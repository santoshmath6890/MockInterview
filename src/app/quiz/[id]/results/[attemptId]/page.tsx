import React from 'react';
import { prisma } from "@/lib/db";
import { notFound } from 'next/navigation';
import QuizResultsView from './QuizResultsView';

interface PageProps {
    params: Promise<{ id: string, attemptId: string }>;
}

export default async function Page({ params }: PageProps) {
    const { id, attemptId } = await params;

    const attempt = await prisma.quizAttempt.findUnique({
        where: { id: attemptId },
        include: {
            quiz: true,
            answers: {
                include: {
                    question: true
                }
            }
        }
    });

    if (!attempt) notFound();

    // Fetch average score for this quiz to show benchmarking
    const avgData = await prisma.quizAttempt.aggregate({
        where: { quizId: attempt.quizId, status: 'Completed' },
        _avg: { score: true }
    });

    const reviews = attempt.answers.map(ans => ({
        id: ans.question.id,
        text: ans.question.text,
        userAnswer: ans.userAnswer || 'No Answer',
        correctAnswer: ans.question.correctAnswer,
        explanation: ans.question.explanation,
        isCorrect: ans.isCorrect
    }));

    return (
        <QuizResultsView 
            quizId={attempt.quizId}
            quizTitle={attempt.quiz.title}
            score={attempt.score}
            timeSpent={attempt.timeSpent || 0}
            correctCount={attempt.correctCount}
            incorrectCount={attempt.incorrectCount}
            avgScore={avgData._avg.score || 0}
            reviews={reviews}
        />
    );
}
