import { NextResponse } from "next/server";
import { ROLE_PROMPTS, RoleKey } from "@/ai/prompts/roles";
import { HfInference } from "@huggingface/inference";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any) as any;
        const body = await req.json();
        let { messages, role, level, industry, type, resumeText, difficulty, company, lastAnswerScore } = body;

        // If no resumeText provided, try to fetch user's primary resume
        if (!resumeText && session?.user?.id) {
            const primaryResume = await prisma.resume.findFirst({
                where: { userId: session.user.id, isPrimary: true }
            });
            if (primaryResume) {
                resumeText = primaryResume.parsedText;
            }
        }

        if (!process.env.HF_ACCESS_TOKEN) {
            const lastUserMsg = messages[messages.length - 1].content;
            return NextResponse.json({
                content: `[Simulation Mode] I understand you have experience with ${lastUserMsg.slice(0, 30)}... Could you delve deeper into a specific technical challenge you faced at ${company || 'your last role'}?`,
            });
        }

        const roleConfig = ROLE_PROMPTS[role as RoleKey] || ROLE_PROMPTS['SWE'];
        const persona = roleConfig.persona;
        
        // Adaptive Difficulty Logic: Adjust difficulty based on last answer score
        let effectiveDifficulty = difficulty || 'Moderate';
        if (lastAnswerScore !== undefined) {
            if (lastAnswerScore >= 8) effectiveDifficulty = 'Challenging (Advanced)';
            else if (lastAnswerScore < 4) effectiveDifficulty = 'Supportive (Fundamental)';
        }

        const companyContext = company ? `
        COMPANY SPECIFIC FOCUS: ${company}
        - Google: Focus on scalable systems, deep data structures, and "Googlyness".
        - Amazon: Frame questions around Leadership Principles (Customer Obsession, Ownership, etc.).
        - Microsoft: Emphasize design patterns, enterprise scale, and collaborative problem solving.
        - Meta: Focus on rapid iteration, performance at scale, and behavioral fit.
        - Netflix: Challenge on high-ownership, stunning colleagues, and radical transparency.
        ` : '';

        // Constructing a robust system prompt based on user requirements
        const systemPrompt = `
        ${persona}
        
        INTERVIEW CONTEXT:
        - Candidate Target Role: ${role}
        - Experience Level: ${level || 'Professional'}
        - Target Company: ${company || 'General Tech Firm'}
        - Interview Type: ${type || 'General'}
        - Current Difficulty: ${effectiveDifficulty}
        
        ${companyContext}

        INSTRUCTIONS:
        1. Conduct a realistic, highly technical engineering interview.
        2. Ask ONE question at a time.
        3. ADAPTIVE DIFFICULTY: If the candidate is doing well, increase the technical depth (e.g., edge cases, performance trade-offs, internal mechanics). If they struggle, provide supportive hints.
        4. TAILOR TO PROJECTS: Analyze the resume context below specifically for engineering projects. Ask questions about the architectural choices, challenges faced, and trade-offs made in those specific projects.
        5. SYSTEM DESIGN & DSA: Occasionally probe into relevant data structures or system design choices related to the candidate's experience.
        6. Ask deep follow-up questions (e.g., "Why did you choose PostgreSQL over MongoDB for this project?") based on the candidate's last answer.
        7. Maintain a professional, rigorous, and intellectually stimulating tone.

        RESUME CONTEXT (Engineering Focus):
        ${resumeText || "No resume provided. Focus on core engineering competencies and algorithmic thinking."}
        
        CURRENT CONVERSATION:
        Focus on the immediate next natural follow-up or a new topic if the previous one is exhausted.
        `.trim();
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
            currentDifficulty: effectiveDifficulty
        });
    } catch (error: any) {
        console.error("HF AI API Error:", error);
        return NextResponse.json({
            content: "I'm having a bit of trouble processing that. Could we perhaps approach this from a different angle?"
        }, { status: 200 });
    }
}
