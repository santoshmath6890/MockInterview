import { NextResponse } from "next/server";
import { ROLE_PROMPTS, RoleKey } from "@/ai/prompts/roles";
import { HfInference } from "@huggingface/inference";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

export async function POST(req: Request) {
    try {
        const body = await req.json();
        let { messages, role, roleDisplay, level, industry, type, resumeText, difficulty, company, lastAnswerScore, mode, numQuestions, skills, isCodingMode, isDesignMode } = body;
        
        const questionIndex = Math.floor(messages.length / 2);
        const totalExpected = numQuestions || 10;

        const roleConfig = ROLE_PROMPTS[role as RoleKey] || ROLE_PROMPTS['SWE'];
        const persona = roleConfig.persona;
        
        const systemPrompt = `You are an elite expert AI Interviewer specialized in ${roleDisplay || role} (${level || 'Professional'} level).
Your goal is to conduct a realistic, high-fidelity interview that feels exactly like a top-tier tech company process.

Current Interview Context:
- Mode: ${mode || 'Normal'}
- Focus Skills: ${skills?.join(', ') || 'General domain proficiency'}
- Status: ${isCodingMode ? 'CODING MODE ACTIVE' : isDesignMode ? 'SYSTEM DESIGN MODE ACTIVE' : 'TALK MODE'}

${isCodingMode ? `
PHASE: TECHNICAL CODING
- Your task: Present a relevant coding challenge suitable for a ${level} level.
- Interaction: DO NOT provide the solution. Wait for the user to brainstorm, then code. 
- Follow-up: Ask about time/space complexity and offer potential optimizations only after they submit code.
` : isDesignMode ? `
PHASE: SYSTEM DESIGN
- Your task: Present a large-scale system design problem.
- Focus: Ask about database choices, scaling strategies, bottlenecks, and CAP theorem trade-offs.
` : `
PHASE: SCREENING / BEHAVIORAL
- Start with a warm introduction.
- Use the STAR method for behavioral questions.
- Maintain a professional tone.
`}

CRITICAL RULES:
1. ONLY ASK ONE QUESTION AT A TIME.
2. ADAPTIVE DIFFICULTY: If the user is doing well, increase complexity.
3. If a user runs code (you will see [Action: Ran Code]), analyze it briefly and ask a relevant follow-up.
4. Keep responses concise (under 100 words).

Identity: ${persona}`;

        const response = await hf.chatCompletion({
            model: "meta-llama/Meta-Llama-3-8B-Instruct",
            messages: [
                { role: "system", content: systemPrompt },
                ...messages.map((m: any) => ({ role: m.role, content: m.content })),
            ],
            max_tokens: 500,
            temperature: 0.7,
        });

        const aiMessage = response.choices[0].message.content;

        return NextResponse.json({
            content: aiMessage,
            currentDifficulty: difficulty || 'Moderate'
        });
    } catch (error: any) {
        console.error("HF AI API Error:", error);
        return NextResponse.json({
            content: "I'm having a bit of trouble processing that. Could we perhaps approach this from a different angle?"
        }, { status: 200 });
    }
}
