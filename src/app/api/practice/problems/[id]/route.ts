
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const problems: any[] = await prisma.$queryRaw`
            SELECT * FROM "Problem" WHERE id = ${params.id} LIMIT 1
        `;
        const problem = problems[0];
        
        if (!problem) {
            return NextResponse.json({ error: "Problem not found" }, { status: 404 });
        }

        return NextResponse.json({ problem });
    } catch (error) {
        console.error("PROBLEM_GET_BY_ID_ERROR:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
