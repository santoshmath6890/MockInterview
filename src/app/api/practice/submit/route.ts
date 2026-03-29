
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { problemId, code, language, isRunOnly } = await req.json();

        const problem = await prisma.problem.findUnique({
            where: { id: problemId }
        });

        if (!problem) {
            return NextResponse.json({ error: "Problem not found" }, { status: 404 });
        }

        // --- SIMULATED EXECUTION ENGINE ---
        // In a real production app, this would trigger a Docker container/sandbox.
        // For this demo, we simulate the results.
        
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate work

        // Check for common errors
        if (code.includes('syntax error')) {
            return NextResponse.json({ 
                status: 'Error', 
                message: 'Syntax Error: Unexpected token',
                runtime: 0,
                memory: 0
            });
        }

        const isSuccess = Math.random() > 0.2; // 80% success rate for demo
        const runtime = Math.floor(Math.random() * 100) + 10;
        const memory = Math.floor(Math.random() * 50) + 5;

        const result = {
            status: isSuccess ? 'Passed' : 'Failed',
            runtime,
            memory,
            testCasesPassed: isSuccess ? 10 : 7,
            totalTestCases: 10,
            output: isSuccess ? "Accepted" : "Wrong Answer at Test Case 8"
        };

        if (!isRunOnly) {
            // Log submission if it's a real submit
            await prisma.submission.create({
                data: {
                    userId: session.user.id,
                    problemId,
                    code,
                    language,
                    status: result.status,
                    runtime: result.runtime,
                    memory: result.memory
                }
            });
        }

        return NextResponse.json(result);

    } catch (error) {
        console.error("SUBMIT_ERROR:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
