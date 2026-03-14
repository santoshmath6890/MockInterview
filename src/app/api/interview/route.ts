import { NextResponse } from "next/server";
import { ROLE_PROMPTS, RoleKey } from "@/ai/prompts/roles";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

export async function POST(req: Request) {
    try {
        const { messages, role, level, industry, type, resumeText, difficulty, company, lastAnswerScore } = await req.json();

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
        1. Conduct a realistic, professional interview.
        2. Ask ONE question at a time.
        3. ADAPTIVE DIFFICULTY: If the candidate is doing well, increase the technical depth and complexity. If they struggle, provide supportive hints or shift to foundational concepts.
        4. Tailor questions based on the candidate's experience and the resume provided below.
        5. If a resume is provided, analyze it for specific technologies, achievements, and past companies.
        6. Ask deep follow-up questions based on the candidate's last answer.
        7. Maintain a consistent, professional, and slightly challenging tone.
        
        RESUME CONTEXT:
        ${resumeText || "No resume provided. Focus on general competency for the role."}
        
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
