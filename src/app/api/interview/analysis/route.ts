import { NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

export async function POST(req: Request) {
    try {
        const { code, role, level } = await req.json();

        const prompt = `Review the following code for a ${role} (${level}) interview.
Analyze:
1. Time Complexity
2. Space Complexity
3. Optimization suggestions
4. Potential edge cases

Code:
${code}

Return a JSON object with: 
{
  "timeComplexity": "...",
  "spaceComplexity": "...",
  "optimization": "...",
  "edgeCases": ["...", "..."]
}`;

        const response = await hf.chatCompletion({
            model: "meta-llama/Meta-Llama-3-8B-Instruct",
            messages: [
                { role: "system", content: "You are an expert technical interviewer. Output ONLY valid raw JSON." },
                { role: "user", content: prompt },
            ],
            max_tokens: 500,
            temperature: 0.1,
        });

        const rawContent = response.choices[0].message.content;
        const analysis = JSON.parse(rawContent?.match(/\{[\s\S]*\}/)?.[0] || "{}");

        return NextResponse.json({ analysis });
    } catch (error: any) {
        console.error("Analysis Error:", error);
        return NextResponse.json({ 
            analysis: {
                timeComplexity: "Calculating...",
                spaceComplexity: "Calculating...",
                optimization: "Could not analyze code structure at this moment.",
                edgeCases: ["None detected"]
            }
        });
    }
}
