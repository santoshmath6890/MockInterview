import { NextResponse } from "next/server";
import { ROLE_PROMPTS } from "@/ai/prompts/roles";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

export async function POST(req: Request) {
    try {
        const { messages, role, resumeText } = await req.json();

        if (!process.env.HF_ACCESS_TOKEN) {
            // Fallback for simulation if no API key is set
            const lastUserMsg = messages[messages.length - 1].content;
            return NextResponse.json({
                content: `[FREE FALLBACK] That's a great point about ${lastUserMsg.slice(0, 20)}... Can you elaborate more on the specific impact your decision had on the project?`,
            });
        }

        const persona = ROLE_PROMPTS[role as keyof typeof ROLE_PROMPTS].persona;
        const systemPrompt = `${persona}. You are conducting a mock interview. Stay in character. ${resumeText ? `Use the following resume context to tailor your questions: ${resumeText}` : "No resume context provided, conduct a general interview for the role."}`;

        // Hugging Face Free Inference API call
        const response = await hf.chatCompletion({
            model: "meta-llama/Meta-Llama-3-8B-Instruct",
            messages: [
                { role: "system", content: systemPrompt },
                ...messages.map((m: any) => ({ role: m.role, content: m.content })),
            ],
            max_tokens: 500,
            temperature: 0.7,
        });

        return NextResponse.json({
            content: response.choices[0].message.content,
        });
    } catch (error: any) {
        console.error("HF AI API Error:", error);
        // Return a graceful error message instead of 500 if possible
        return NextResponse.json({
            content: "I'm having a bit of trouble thinking right now. Could you please rephrase your answer?"
        }, { status: 200 }); // Return 200 to keep UI stable
    }
}
