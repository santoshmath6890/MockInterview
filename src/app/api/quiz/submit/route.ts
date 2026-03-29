import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions as any) as any;
    if (!session?.user) {
        return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { quizId, answers, timeSpent } = await req.json();

        // 1. Fetch questions to verify answers
        const quiz = await prisma.quiz.findUnique({
            where: { id: quizId },
            include: { questions: true }
        });

        if (!quiz) {
            return NextResponse.json({ success: false, error: 'Quiz not found' }, { status: 404 });
        }

        // 2. Calculate score
        let correctCount = 0;
        let incorrectCount = 0;
        const attemptAnswers: { questionId: string; userAnswer: string; isCorrect: boolean }[] = [];

        for (const question of quiz.questions) {
            const userAnswer = answers[question.id];
            // Only process if the question was part of the set (client sends subset)
            if (userAnswer !== undefined) {
                const isCorrect = userAnswer === question.correctAnswer;
                if (isCorrect) correctCount++;
                else incorrectCount++;

                attemptAnswers.push({
                    questionId: question.id,
                    userAnswer,
                    isCorrect
                });
            }
        }

        const totalAnswered = correctCount + incorrectCount;
        const score = totalAnswered > 0 ? (correctCount / totalAnswered) * 100 : 0;

        // 3. Create Attempt and Answers in a transaction
        const attempt = await prisma.$transaction(async (tx) => {
            const newAttempt = await tx.quizAttempt.create({
                data: {
                    userId: session.user.id,
                    quizId,
                    score,
                    timeSpent,
                    correctCount,
                    incorrectCount,
                    status: 'Completed',
                    answers: {
                        create: attemptAnswers
                    }
                }
            });

            // Update user's last active
            await tx.user.update({
                where: { id: session.user.id },
                data: { lastActive: new Date() }
            });

            return newAttempt;
        });

        return NextResponse.json({ 
            success: true, 
            attemptId: attempt.id,
            score 
        });

    } catch (error) {
        console.error('Quiz submission error:', error);
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
}
