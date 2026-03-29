
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const difficulty = searchParams.get('difficulty');
        const category = searchParams.get('category');
        const search = searchParams.get('search');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = 50;
        const skip = (page - 1) * limit;
        
        // Raw SQL fallback for when Prisma client generation fails on Windows EPERM
        const problems: any[] = await prisma.$queryRaw`
            SELECT id, title, difficulty, category, tags, "createdAt"
            FROM "Problem"
            WHERE 
                (${difficulty ? difficulty : 'All'} = 'All' OR "difficulty" = ${difficulty})
                AND (${category ? category : 'All'} = 'All' OR "category" = ${category})
                AND (${search ? `%${search}%` : '%%'} IS NULL OR "title" ILIKE ${search ? `%${search}%` : '%%'})
            ORDER BY "createdAt" ASC
            LIMIT ${limit}
            OFFSET ${skip}
        `;

        return NextResponse.json({ problems: problems || [] });
    } catch (error: any) {
        console.error("PROBLEMS_GET_ERROR:", error);
        return NextResponse.json({ problems: [], error: error.message }, { status: 500 });
    }
}

// Admin API to seed/create problems (Simplified)
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const problem = await (prisma as any).problem.create({
            data: body
        });
        return NextResponse.json({ problem }, { status: 201 });
    } catch (error) {
        console.error("PROBLEM_CREATE_ERROR:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
