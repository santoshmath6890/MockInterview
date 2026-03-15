import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

// Handle GET: Fetch all resumes for the user
export async function GET() {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user) {
            console.log("GET /api/resumes - Unauthorized: No session found");
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const resumes = await (prisma as any).resume.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: "desc" }
        });

        return NextResponse.json(resumes);
    } catch (error) {
        console.error("GET /api/resumes error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// Handle POST: Upload a new resume
export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        if (!session?.user) {
            console.log("POST /api/resumes - Unauthorized: No session found");
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { fileName, fileSize, fileUrl, parsedText } = body;

        console.log("Uploading resume for user:", session.user.id, fileName);

        const resumeCount = await (prisma as any).resume.count({
            where: { userId: session.user.id }
        });

        if (resumeCount >= 3) {
            return NextResponse.json({ error: "Exceeded limit of 3 resumes" }, { status: 400 });
        }

        const resume = await (prisma as any).resume.create({
            data: {
                userId: session.user.id,
                fileName,
                fileSize,
                fileUrl,
                parsedText,
                isPrimary: resumeCount === 0 // Make primary if it's the first one
            }
        });

        return NextResponse.json(resume);
    } catch (error) {
        console.error("POST /api/resumes error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// Handle PATCH: Set a resume as primary
export async function PATCH(req: Request) {
    const session = await getServerSession(authOptions as any) as any;
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await req.json();

    // Transaction to unset existing primary and set new one
    await prisma.$transaction([
        (prisma as any).resume.updateMany({
            where: { userId: session.user.id },
            data: { isPrimary: false }
        }),
        (prisma as any).resume.update({
            where: { id, userId: session.user.id },
            data: { isPrimary: true }
        })
    ]);

    return NextResponse.json({ success: true });
}

// Handle DELETE: Remove a resume
export async function DELETE(req: Request) {
    const session = await getServerSession(authOptions as any) as any;
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await (prisma as any).resume.delete({
        where: { id, userId: session.user.id }
    });

    return NextResponse.json({ success: true });
}
