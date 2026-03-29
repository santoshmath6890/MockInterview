// Direct fetch used for AI Router compatibility

export interface GeneratedQuestion {
    category: string;
    difficulty: string;
    question: string;
    options: { text: string; isCorrect: boolean }[];
    correctAnswer: string;
    explanation: string;
}

export class QuizGeneratorService {
    public static async generateQuiz(
        category: string,
        difficulty: string,
        count: number,
        previousScore?: number
    ): Promise<{ questions: GeneratedQuestion[], description: string }> {
        // Adaptive Difficulty Logic
        let finalDifficulty = difficulty;
        if (previousScore !== undefined) {
            if (previousScore > 80) {
                finalDifficulty = difficulty === "Easy" ? "Medium" : "Hard";
            } else if (previousScore < 50) {
                finalDifficulty = difficulty === "Hard" ? "Medium" : "Easy";
            }
        }

        const systemPrompt = `You are an advanced AI-powered quiz generation system.
Generate exactly ${count} multiple-choice questions (MCQs) for the category: ${category}.
Difficulty: ${finalDifficulty}.

RULES:
1. Respond ONLY with valid raw JSON.
2. Each question must have exactly 4 options.
3. Only ONE option must be correct.
4. Correct answer must be the EXACT FULL TEXT of the correct option.
5. Provide a short, clear explanation.
6. Also provide a "description" field summarizing the quiz.
7. CRITICAL: All 4 options must be UNIQUE. Do not repeat the same answer text.

OUTPUT FORMAT (JSON):
{
  "description": "...",
  "questions": [
    {
      "category": "${category}",
      "difficulty": "${finalDifficulty}",
      "question": "...",
      "options": [{ "text": "...", "isCorrect": true }, ...],
      "correctAnswer": "...",
      "explanation": "..."
    }
  ]
}`;

        try {
            const token = process.env.HF_ACCESS_TOKEN;
            const res = await fetch('https://router.huggingface.co/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    model: "meta-llama/Llama-3.1-8B-Instruct",
                    messages: [
                        { role: "system", content: systemPrompt },
                        { role: "user", content: `Generate ${count} ${finalDifficulty} level questions for ${category}. Ensure no duplicate choices.` }
                    ],
                    max_tokens: 4000,
                    temperature: 0.7,
                })
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(`AI Router Error (${res.status}): ${JSON.stringify(errorData)}`);
            }

            const chatData = await res.json();
            let raw = chatData.choices[0].message.content || "";
            
            // Cleanup: remove markdown blocks
            raw = raw.replace(/```json\n?|```/g, "").trim();

            const jsonMatch = raw.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
            if (!jsonMatch) throw new Error("Format Error: AI response was not JSON.");
            
            const data = JSON.parse(jsonMatch[0]);
            
            // Post-processing: Deduplicate options
            const processedQuestions = (data.questions || data).map((q: any) => {
                const seenTexts = new Set();
                const uniqueOptions = q.options.filter((o: any) => {
                    const text = (o.text || o).toString().trim();
                    if (seenTexts.has(text)) return false;
                    seenTexts.add(text);
                    return true;
                });

                // If duplicates were found, add fillers
                while (uniqueOptions.length < 4) {
                    uniqueOptions.push({ text: `None of the above ${uniqueOptions.length}`, isCorrect: false });
                }

                return { ...q, options: uniqueOptions.slice(0, 4) };
            });

            return {
                questions: processedQuestions.slice(0, count),
                description: data.description || `${category} fundamentals`
            };
        } catch (error) {
            console.warn("AI Generation failed, using high-quality fallback:", error);
            
            // High-quality Mock Fallback
            return {
                description: `${category} Key Concepts, Best Practices`,
                questions: Array(count).fill(null).map((_, i) => ({
                    category,
                    difficulty: finalDifficulty,
                    question: `Sample ${category} Question #${i+1} (Local Mock Mode)`,
                    options: [
                        { text: "Option 1 (Correct Example)", isCorrect: true },
                        { text: "Option 2", isCorrect: false },
                        { text: "Option 3", isCorrect: false },
                        { text: "Option 4", isCorrect: false }
                    ],
                    correctAnswer: "Option 1 (Correct Example)",
                    explanation: "This is a local question because the AI generator is currently busy or unreachable."
                }))
            };
        }
    }
}
