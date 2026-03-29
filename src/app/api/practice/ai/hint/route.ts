
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const { problemId, hintLevel, code } = await req.json();

        const problem = await prisma.problem.findUnique({
            where: { id: problemId }
        });

        if (!problem) return NextResponse.json({ error: "Problem not found" }, { status: 404 });

        // Logic to generate/fetch hint based on problem + code
        const hints = [
            "Hint 1: Think about how you can use a hash map to look up targets.",
            "Hint 2: Try for a single pass through the array. What information do you need as you iterate?",
            "Hint 3: For each element 'x', check if 'target - x' is already in your map. If so, you've found the pair."
        ];

        return NextResponse.json({ hint: hints[hintLevel - 1] || "All hints unlocked." });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
