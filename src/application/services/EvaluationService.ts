import { Message } from "./SessionService";

export interface EvaluationResult {
    overallScore: number;
    starBreakdown: {
        situation: number;
        task: number;
        action: number;
        result: number;
    };
    feedback: string;
    strengths: string[];
    improvements: string[];
}

export class EvaluationService {
    public static async evaluateSession(messages: Message[]): Promise<EvaluationResult> {
        // Logic to analyze messages using STAR (Situation, Task, Action, Result)
        // In a real app, this would be a prompt to an AI model

        // Simulating deep analysis
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    overallScore: 8.2,
                    starBreakdown: {
                        situation: 9,
                        task: 8,
                        action: 8.5,
                        result: 7, // Common weakness: not quantifying results
                    },
                    feedback: "Great technical depth, but try to use more specific numbers in your 'Result' section of the STAR method.",
                    strengths: ["Technical Clarity", "Tone Confidence", "Structured Approaches"],
                    improvements: ["Quantify Results", "Reduce Filler Words", "Closing Statements"],
                });
            }, 2000);
        });
    }
}
