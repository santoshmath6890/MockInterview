import React from 'react';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect, notFound } from 'next/navigation';
import QuizRunner from './QuizRunner';

interface PageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ params, searchParams }: PageProps) {
    const session = await getServerSession(authOptions as any) as any;
    if (!session?.user) redirect("/auth/signin");

    const { id } = await params;
    const { count, difficulty, timeLimit } = await searchParams;

    const quiz = await prisma.quiz.findUnique({
        where: { id },
        include: { questions: true }
    });

    if (!quiz) notFound();

    // Filter questions based on difficulty if requested
    let filteredQuestions = [...quiz.questions];
    if (difficulty && difficulty !== 'All Levels') {
        filteredQuestions = filteredQuestions.filter(q => q.difficulty === difficulty);
    }

    // Slice to the requested count
    const limit = parseInt(count as string) || 10;
    const selectedQuestions = filteredQuestions
        .sort(() => Math.random() - 0.5) // Shuffle
        .slice(0, limit);

    // Parse time limit
    let timeLimitMinutes: number | null = null;
    if (timeLimit && timeLimit !== 'No Time Limit') {
        timeLimitMinutes = parseInt((timeLimit as string).split(' ')[0]);
    }

    // Convert options from Json to string[] for typing
    const formattedQuestions = selectedQuestions.map(q => ({
        id: q.id,
        text: q.text,
        options: q.options as string[],
        difficulty: q.difficulty
    }));

    return (
        <QuizRunner 
            quizId={quiz.id}
            quizTitle={quiz.title}
            questions={formattedQuestions}
            timeLimitMinutes={timeLimitMinutes}
        />
    );
}
