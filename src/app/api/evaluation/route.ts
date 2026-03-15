import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import { EvaluationService } from "@/application/services/EvaluationService";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { messages, voiceMetrics, videoMetrics, role, difficulty, industry, type } = await req.json();

        // 1. Generate Advanced AI Evaluation
        const evaluation = await EvaluationService.evaluateSession(
            messages,
            voiceMetrics || [],
            videoMetrics || []
        );

        // 2. Save Interview and Messages to Database
        const interview = await prisma.interview.create({
            data: {
                userId: session.user.id,
                role,
                industry: industry || "Technology",
                type: type || "Technical",
                difficulty: difficulty || "Senior",
                overallScore: evaluation.overallScore,
                communicationScore: evaluation.communicationScore,
                technicalScore: evaluation.technicalScore,
                confidenceScore: evaluation.confidenceScore,
                behavioralFitScore: evaluation.behavioralFitScore,
                problemSolvingScore: evaluation.problemSolvingScore,
                feedback: evaluation.feedbackReport,
                evaluationData: evaluation as any,
                strengths: evaluation.strengths.join("; "),
                weaknesses: evaluation.weaknesses.join("; "),
                improvementPlan: evaluation.improvementPlan,
                messages: {
                    create: messages.map((m: any) => ({
                        role: m.role,
                        content: m.content,
                        timestamp: new Date(m.timestamp),
                        voiceTone: m.metrics?.voice?.tone,
                        speechPace: m.metrics?.voice?.pace,
                        fillerWords: m.metrics?.voice?.fillerWords?.length,
                        eyeContactScore: m.metrics?.video?.eyeContactScore,
                        sentiment: m.metrics?.voice?.clarity > 80 ? "Positive" : "Neutral",
                    }))
                }
            }
        });

        // 3. Update User Readiness Score (Weighted Average)
        const user = await prisma.user.findUnique({ where: { id: session.user.id } });
        const currentReadiness = user?.readinessScore || 70;
        const newReadiness = (currentReadiness * 0.7) + (evaluation.overallScore * 10 * 0.3);

        await prisma.user.update({
            where: { id: session.user.id },
            data: {
                readinessScore: Math.min(100, newReadiness),
                lastActive: new Date()
            }
        });

        return NextResponse.json({ id: interview.id });
    } catch (error: any) {
        console.error("Evaluation API Error:", error);
        return NextResponse.json({ error: "Failed to generate report" }, { status: 500 });
    }
}
