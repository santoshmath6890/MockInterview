import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
<<<<<<< HEAD
import { EvaluationService } from "@/application/services/EvaluationService";
=======
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);
>>>>>>> origin/v0.5

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

<<<<<<< HEAD
        const { messages, voiceMetrics, videoMetrics, role, difficulty, industry, type } = await req.json();

        // 1. Generate Advanced AI Evaluation
        const evaluation = await EvaluationService.evaluateSession(
            messages,
            voiceMetrics || [],
            videoMetrics || []
        );
=======
        const { messages, role, difficulty } = await req.json();

        // 1. Generate AI Summary and STAR Breakdown
        let evaluationData = {
            situation: 7,
            task: 8,
            action: 7,
            result: 6,
            overall: 7.0
        };
        let feedback = "Great performance! Focus more on quantifying your results.";

        if (process.env.HF_ACCESS_TOKEN) {
            const transcript = messages.map((m: any) => `${m.role.toUpperCase()}: ${m.content}`).join("\n");

            const prompt = `Analyze this ${role} interview transcript using the STAR method (Situation, Task, Action, Result). 
            Transcript:
            ${transcript}
            
            Provide a JSON response with scores (0-10) for each STAR category and a short constructive feedback summary.
            Format: { "situation": number, "task": number, "action": number, "result": number, "overall": number, "feedback": "string" }`;

            try {
                const response = await hf.chatCompletion({
                    model: "meta-llama/Meta-Llama-3-8B-Instruct",
                    messages: [
                        { role: "system", content: "You are a senior interview evaluator. Output only valid JSON." },
                        { role: "user", content: prompt }
                    ],
                    max_tokens: 500,
                });

                const content = response.choices[0].message.content || "";
                const jsonMatch = content.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    const aiResult = JSON.parse(jsonMatch[0]);
                    evaluationData = {
                        situation: aiResult.situation || 7,
                        task: aiResult.task || 7,
                        action: aiResult.action || 7,
                        result: aiResult.result || 7,
                        overall: aiResult.overall || 7.0
                    };
                    feedback = aiResult.feedback || feedback;
                }
            } catch (e) {
                console.error("AI Evaluation failed, using fallback:", e);
            }
        }
>>>>>>> origin/v0.5

        // 2. Save Interview and Messages to Database
        const interview = await prisma.interview.create({
            data: {
                userId: session.user.id,
                role,
<<<<<<< HEAD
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
                strengths: evaluation.strengths,
                weaknesses: evaluation.weaknesses,
                improvementPlan: evaluation.improvementPlan,
=======
                difficulty: difficulty || "Senior",
                overallScore: evaluationData.overall,
                feedback: feedback,
                evaluationData: evaluationData as any,
>>>>>>> origin/v0.5
                messages: {
                    create: messages.map((m: any) => ({
                        role: m.role,
                        content: m.content,
<<<<<<< HEAD
                        timestamp: new Date(m.timestamp),
                        voiceTone: m.metrics?.voice?.tone,
                        speechPace: m.metrics?.voice?.pace,
                        fillerWords: m.metrics?.voice?.fillerWords?.length,
                        eyeContactScore: m.metrics?.video?.eyeContactScore,
                        sentiment: m.metrics?.voice?.clarity > 80 ? "Positive" : "Neutral",
=======
                        timestamp: new Date(m.timestamp)
>>>>>>> origin/v0.5
                    }))
                }
            }
        });

        // 3. Update User Readiness Score (Weighted Average)
        const user = await prisma.user.findUnique({ where: { id: session.user.id } });
        const currentReadiness = user?.readinessScore || 70;
<<<<<<< HEAD
        const newReadiness = (currentReadiness * 0.7) + (evaluation.overallScore * 10 * 0.3);
=======
        const newReadiness = (currentReadiness * 0.7) + (evaluationData.overall * 10 * 0.3);
>>>>>>> origin/v0.5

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
