import React from 'react';
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import QuizSetup from './QuizSetup';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
    const { id } = await params;
    
    const quiz = await prisma.quiz.findUnique({
        where: { id }
    });

    if (!quiz) {
        notFound();
    }

    return (
        <QuizSetup 
            quizId={quiz.id} 
            quizTitle={quiz.title} 
        />
    );
}
