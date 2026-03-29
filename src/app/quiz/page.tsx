import React from 'react';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from 'next/navigation';
import styles from './quiz.module.css';
import { 
    BookOpen, ChevronRight, Code2, Globe, Database, 
    Cloud, Shield, Smartphone, LayoutGrid, List
} from 'lucide-react';
import Link from 'next/link';
import QuizNav from './QuizNav';
import QuizGrid from './QuizGrid';

const STATIC_CATEGORIES = [
    { title: 'JavaScript', questions: '146', attempts: '28' },
    { title: 'TypeScript', questions: '62', attempts: '10' },
    { title: 'React', questions: '82', attempts: '3' },
    { title: 'HTML', questions: '63', attempts: '8' },
    { title: 'CSS', questions: '68', attempts: '4' },
    { title: 'Python', questions: '70', attempts: '6' },
    { title: 'Java', questions: '127', attempts: '7' },
    { title: 'SQL', questions: '103', attempts: '14' },
    { title: 'Node.js', questions: '30', attempts: '2' },
    { title: 'Git', questions: '87', attempts: '5' },
    { title: 'AWS', questions: '100', attempts: '1' },
    { title: 'Docker', questions: '30', attempts: '0' },
    { title: 'System Design', questions: '109', attempts: '1' },
    { title: 'Data Structures', questions: '40', attempts: '1' },
    { title: 'Behavioral', questions: '64', attempts: '8' },
    { title: 'General Programming', questions: '56', attempts: '6' },
    { title: 'API', questions: '75', attempts: '2' },
    { title: 'Cloud', questions: '57', attempts: '0' },
    { title: 'Testing', questions: '96', attempts: '0' },
    { title: 'Security', questions: '50', attempts: '2' }
];

export default async function QuizPage({ searchParams }: { searchParams: Promise<{ tab?: string, topic?: string }> }) {
    const params = await searchParams;
    const tab = params.tab || 'categories';
    const topic = params.topic || '';
    const session = await getServerSession(authOptions as any) as any;
    if (!session?.user) redirect("/auth/signin");

    // Fetch history only if needed
    let history: any[] = [];
    let userAttempts: any[] = [];
    
    if (tab === 'history') {
        try {
            if (session.user.id !== "fallback-user-id") {
                const [q, a] = await Promise.all([
                    prisma.quiz.findMany({ 
                        where: { userId: session.user.id }, // Assuming we only show user's generated quizzes in history
                        orderBy: { createdAt: 'desc' } 
                    }),
                    prisma.quizAttempt.findMany({ where: { userId: session.user.id } })
                ]);
                history = q;
                userAttempts = a;
            }
        } catch (e: any) {
            console.error("Failed to fetch history:", e.message);
        }
    }

    const attemptCounts = userAttempts.reduce((acc: any, curr: any) => {
        acc[curr.quizId] = (acc[curr.quizId] || 0) + 1;
        return acc;
    }, {});

    return (
        <div className={styles.container}>
            <QuizNav />
            <QuizGrid 
                tab={tab}
                history={history}
                attemptCounts={attemptCounts}
                staticCategories={STATIC_CATEGORIES}
            />
        </div>
    );
}
