
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const { code, problemId } = await req.json();

        // AI logic here using OpenAI/HuggingFace etc.
        const suggestions = [
            { category: 'Optimization', text: 'You could replace the nested loop with a hash map to reduce time complexity to O(n).' },
            { category: 'Mistake', text: 'Consider edge cases like empty arrays or targets with no matching pairs.' },
            { category: 'Approach', text: 'If you want to save space, consider sorting the array first and using the two-pointer approach.' }
        ];

        return NextResponse.json({ suggestions });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
