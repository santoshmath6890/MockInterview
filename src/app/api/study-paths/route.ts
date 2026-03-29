import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const role = searchParams.get("role");
        const difficulty = searchParams.get("difficulty");
        const search = searchParams.get("search");

        const where: any = { userId: session.user.id };
        if (role && role !== "All") where.role = role;
        if (difficulty && difficulty !== "All") where.difficulty = difficulty;
        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } }
            ];
        }

        const paths = await prisma.studyPath.findMany({
            where,
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json({ paths });

    } catch (error: any) {
        console.error("Study Path GET API Error:", error);
        return NextResponse.json({ error: "Failed to fetch study paths." }, { status: 500 });
    }
}
