import { NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

export async function POST(req: Request) {
    try {
        const { currentProblem, level, role, code } = await req.json();

        const prompt = `Provide a level ${level} hint for the following coding problem.
Role: ${role}
Problem: ${currentProblem}
Current User Code: ${code || 'None'}

Level 1: General idea (no approach)
Level 2: Step-by-step approach
Level 3: Logic and Pseudocode

Output ONLY the hint text. Keep it under 50 words.`;

        const response = await hf.chatCompletion({
            model: "meta-llama/Meta-Llama-3-8B-Instruct",
            messages: [
                { role: "system", content: "You are a helpful yet critical technical interviewer." },
                { role: "user", content: prompt },
            ],
            max_tokens: 200,
            temperature: 0.5,
        });

        return NextResponse.json({ hint: response.choices[0].message.content });
    } catch (error: any) {
        console.error("Hint Error:", error);
        return NextResponse.json({ hint: "Focus on the core data structure first." });
    }
}
