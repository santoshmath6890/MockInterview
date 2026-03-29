import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from '@/lib/db';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        const questions = await prisma.quizQuestion.findMany({
            where: { quizId: id },
            select: {
                id: true,
                text: true,
                options: true,
                difficulty: true,
                // Do NOT expose correctAnswer or explanation here
            },
            orderBy: { createdAt: 'asc' }
        });

        return NextResponse.json({ questions });
    } catch (error) {
        console.error('GET /api/quiz/[id]/questions error:', error);
        return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
    }
}
