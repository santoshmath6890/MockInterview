import { HfInference } from "@huggingface/inference";

export interface StudyModule {
    title: string;
    duration: string;
}

export interface GeneratedStudyPath {
    title: string;
    description: string;
    duration: string;
    role: string;
    difficulty: string;
    modules: StudyModule[];
    tags: string[];
}

export class StudyPathService {
    private static hf = new HfInference(process.env.HF_ACCESS_TOKEN);

    public static async generatePath(
        role: string,
        difficulty: string
    ): Promise<GeneratedStudyPath> {
        const systemPrompt = `You are an expert career coach and technical educator.
Create a detailed, structured study path for a ${role} at the ${difficulty} level.

RULES:
1. Respond ONLY with valid JSON (no markdown blocks, no extra text).
2. The path must include a title, description, total estimated duration (e.g., "40 hours"), and 4-6 learning modules.
3. Each module must have a title and its own duration (e.g., "8h").
4. Include 3-5 relevant technical tags (e.g., "React", "Node.js", "System Design").

OUTPUT FORMAT:
{
  "title": "Role Mastery Path",
  "description": "Comprehensive guide to mastering...",
  "duration": "40 hours",
  "role": "${role}",
  "difficulty": "${difficulty}",
  "tags": ["Tag1", "Tag2"],
  "modules": [
    { "title": "Module Name", "duration": "8h" },
    ...
  ]
}`;

        try {
            const response = await this.hf.chatCompletion({
                model: "meta-llama/Meta-Llama-3-8B-Instruct",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: `Generate a ${difficulty} study path for a ${role} position.` }
                ],
                max_tokens: 1500,
                temperature: 0.7,
            });

            const raw = response.choices[0].message.content || "";
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            if (!jsonMatch) throw new Error("Could not find JSON in AI response");
            
            const path: GeneratedStudyPath = JSON.parse(jsonMatch[0]);
            return path;
        } catch (error) {
            console.error("Study Path Service Error:", error);
            throw error;
        }
    }

    /**
     * Generates a study path tailored specifically to a user's weak areas.
     */
    public static async generateAdaptivePath(
        role: string,
        weakTopics: string[],
        strengths: string[]
    ): Promise<GeneratedStudyPath> {
        const systemPrompt = `You are an expert AI tutor for engineering students.
Your goal is to create a dynamic recovery study path based on their performance.

USER PROFILE:
- Role: ${role}
- WEAK AREAS: ${weakTopics.join(", ")}
- STRENGTHS: ${strengths.join(", ")}

RULES:
1. Respond ONLY with valid JSON.
2. The path title should reflect a "Recovery" or "Mastery" focus for the weak areas.
3. Prioritize modules that address the WEAK AREAS while building on the STRENGHTS.
4. Total duration should be realistic (10-20 hours for a focused recovery).

JSON FORMAT:
{
  "title": "Topic Mastery: [Weak Subject]",
  "description": "Adaptive path to bridge the gap in...",
  "duration": "15 hours",
  "role": "${role}",
  "difficulty": "Adaptive",
  "tags": ${JSON.stringify(weakTopics)},
  "modules": [
    { "title": "Foundation of [Topic]", "duration": "4h" },
    ...
  ]
}`;

        try {
            const response = await this.hf.chatCompletion({
                model: "meta-llama/Meta-Llama-3-8B-Instruct",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: `Generate a recovery path focusing on ${weakTopics.join(" and ")}.` }
                ],
                max_tokens: 1500,
                temperature: 0.7,
            });

            const raw = response.choices[0].message.content || "";
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            if (!jsonMatch) throw new Error("Could not find JSON in AI response");
            
            return JSON.parse(jsonMatch[0]);
        } catch (error) {
            console.error("Adaptive Path Error:", error);
            throw error;
        }
    }
}
