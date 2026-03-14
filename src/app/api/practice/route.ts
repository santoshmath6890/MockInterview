import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import { LearningEngine } from "@/application/services/LearningEngine";

/**
 * GET /api/practice
 *
 * Returns a personalised learning plan derived from the user's most recent
 * interview evaluation, including weak skill topics, practice questions, and
 * curated learning resources.
 */
export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const userId = session.user.id;

        // Fetch the most recent interview to derive weaknesses
        const latestInterview = await prisma.interview.findFirst({
            where: { userId },
            orderBy: { createdAt: "desc" },
            select: {
                role: true,
                overallScore: true,
                evaluationData: true,
            }
        });

        if (!latestInterview) {
            return NextResponse.json({
                plan: null,
                message: "No interview history found. Complete an interview first to unlock your personalised practice plan."
            });
        }

        // Extract weaknesses from the stored evaluationData JSON
        const evalData = latestInterview.evaluationData as any;
        const weaknesses: string[] = Array.isArray(evalData?.weaknesses) && evalData.weaknesses.length
            ? evalData.weaknesses
            : ["Communication Skills", "Quantifying Impact"];

        const plan = LearningEngine.generatePlan(
            weaknesses,
            latestInterview.role,
            latestInterview.overallScore ?? 7,
            session.user.name ?? undefined
        );

        return NextResponse.json({ plan });

    } catch (error: any) {
        console.error("Practice API Error:", error);
        return NextResponse.json({ error: "Failed to generate practice plan" }, { status: 500 });
    }
}
