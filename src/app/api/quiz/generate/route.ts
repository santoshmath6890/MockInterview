import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { QuizGeneratorService } from "@/application/services/QuizGeneratorService";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { category, difficulty, count } = await req.json();

        if (!category || !difficulty || !count) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // ROBUSTNESS: Ensure the user exists in the database to satisfy foreign key constraints
        // (Necessary for E2E Mock users like 'e2e-mock-id')
        try {
            await prisma.user.upsert({
                where: { id: session.user.id },
                update: {},
                create: {
                    id: session.user.id,
                    email: session.user.email || `${session.user.id}@mock.com`,
                    name: session.user.name || "Mock User"
                }
            });
        } catch (error) {
            console.warn("User upsert failed, continuing anyway:", error);
        }

        // Fetch user's previous performance for adaptive difficulty
        let lastScore: number | undefined;
        try {
            const lastAttempt = await prisma.quizAttempt.findFirst({
                where: { 
                    userId: session.user.id,
                    quiz: { category }
                },
                orderBy: { startedAt: "desc" }
            });
            lastScore = lastAttempt?.score;
        } catch (dbError) {
            console.warn("DB unreachable, skipping performance fetch:", dbError);
        }

        const { questions: generatedQuestions, description } = await QuizGeneratorService.generateQuiz(
            category,
            difficulty,
            count,
            lastScore
        );

        // Create the quiz in the database
        try {
            const quiz = await prisma.quiz.create({
                data: {
                    userId: session.user.id,
                    title: `${category} - ${difficulty} (${new Date().toLocaleDateString()})`,
                    category,
                    description,
                    totalQuestions: generatedQuestions.length,
                    questions: {
                        create: generatedQuestions.map(q => {
                            // ROBUSTNESS: Ensure correctAnswer is the actual text
                            const aiMarkedOption = q.options.find(o => o.isCorrect)?.text;
                            const directMatch = q.options.find(o => o.text.trim() === q.correctAnswer?.trim())?.text;
                            const labelMatch = q.correctAnswer?.match(/Option\s+([A-D])|^\s*([A-D])\s*$/i);
                            let labelOption: string | undefined;
                            if (labelMatch) {
                                const letter = labelMatch[1] || labelMatch[2];
                                const idx = letter.toUpperCase().charCodeAt(0) - 65;
                                if (idx >= 0 && idx < q.options.length) labelOption = q.options[idx].text;
                            }

                            return {
                                text: q.question,
                                options: q.options.map(o => o.text),
                                correctAnswer: directMatch || aiMarkedOption || labelOption || q.correctAnswer,
                                explanation: q.explanation,
                                difficulty: q.difficulty || difficulty
                            };
                        })
                    }
                }
            });
            return NextResponse.json({ quizId: quiz.id });
        } catch (dbError) {
            console.warn("Saving quiz to DB failed, returning mock session ID:", dbError);
            // Fallback for when DB is down: Return a "mock" ID that the frontend can handle
            // or just tell the user to check their DB connection
            return NextResponse.json({ 
                error: "Database unreachable. Please ensure PostgreSQL is running at localhost:5432.",
                isDbError: true 
            }, { status: 503 });
        }

    } catch (error: any) {
        console.error("Quiz Generate API Error:", error);
        return NextResponse.json({ error: "Failed to generate quiz. Please try again." }, { status: 500 });
    }
}
