import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { StudyPathService } from "@/application/services/StudyPathService";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { role, difficulty } = await req.json();

        if (!role || !difficulty) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const generatedPath = await StudyPathService.generatePath(role, difficulty);

        const studyPath = await prisma.studyPath.create({
            data: {
                userId: session.user.id,
                title: generatedPath.title,
                description: generatedPath.description,
                role: generatedPath.role,
                difficulty: generatedPath.difficulty,
                duration: generatedPath.duration,
                tags: generatedPath.tags,
                modules: generatedPath.modules as any,
                status: "In Progress"
            }
        });

        return NextResponse.json(studyPath);

    } catch (error: any) {
        console.error("Study Path Generate API Error:", error);
        return NextResponse.json({ error: "Failed to generate study path. Please try again." }, { status: 500 });
    }
}
