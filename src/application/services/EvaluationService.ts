import { Message } from "./SessionService";
<<<<<<< HEAD
import { SpeechMetrics } from "./SpeechAnalysisService";
import { VideoMetrics } from "./VideoAnalysisService";

export interface EnhancedAnswer {
    question: string;
    original: string;
    enhanced: string;
    logic: string;
    impactLevel: 'High' | 'Medium' | 'Low';
}

export interface EvaluationResult {
    overallScore: number;
    communicationScore: number;
    technicalScore: number;
    confidenceScore: number;
    behavioralFitScore: number;
    problemSolvingScore: number;
=======

export interface EvaluationResult {
    overallScore: number;
>>>>>>> origin/v0.5
    starBreakdown: {
        situation: number;
        task: number;
        action: number;
        result: number;
    };
<<<<<<< HEAD
    enhancedAnswers: EnhancedAnswer[];
    missingConcepts: string[];
    feedbackReport: string;
    strengths: string[];
    weaknesses: string[];
    improvementPlan: string;
    voiceMetrics: Partial<SpeechMetrics>;
    bodyLanguageMetrics: Partial<VideoMetrics>;
}

export class EvaluationService {
    public static async evaluateSession(
        messages: Message[], 
        voiceMetrics: SpeechMetrics[], 
        videoMetrics: VideoMetrics[]
    ): Promise<EvaluationResult> {
        // In a real implementation, this would send the entire transcript + metrics to an LLM
        // for deep semantic and behavioral analysis.
        
        // Aggregate Metrics
        const avgPace = voiceMetrics.reduce((acc, m) => acc + m.pace, 0) / (voiceMetrics.length || 1);
        const avgEyeContact = videoMetrics.reduce((acc, m) => acc + m.eyeContactScore, 0) / (videoMetrics.length || 1);
        const fillerWordCount = voiceMetrics.reduce((acc, m) => acc + m.fillerWords.length, 0);

        // Calculate Scores (Mock logic simulating AI processing)
        const communicationScore = Math.min(10, 10 - (fillerWordCount * 0.5) + (avgPace > 120 && avgPace < 160 ? 1 : 0));
        const technicalScore = 8.5; // Would come from NLP analysis of context
        const confidenceScore = (avgEyeContact / 10) + (avgPace > 110 ? 1 : 0);
        const behavioralFitScore = 8.0;
        const problemSolvingScore = 7.5;

        // NEW: AI Answer Enhancement Logic (Simulated)
        const enhancedAnswers: EnhancedAnswer[] = messages
            .filter(m => m.role === 'user')
            .map((m, idx) => {
                const prevAiMsg = messages.find((msg, i) => msg.role === 'ai' && i < messages.indexOf(m));
                return {
                    question: prevAiMsg?.content || "Tell me about yourself.",
                    original: m.content,
                    enhanced: `[High Impact Version] Based on your experience with ${m.content.slice(0, 20)}..., a stronger answer would emphasize specific outcomes and utilize the STAR method more strictly, highlighting technical ownership.`,
                    logic: "Shifts from passive 'doing' to active 'leading' and 'solving'.",
                    impactLevel: 'High' as 'High' | 'Medium' | 'Low'
                };
            }).slice(-3); // Only enhance the last 3 for focus

        const missingConcepts = ["Horizontal Scaling", "Eventual Consistency", "Infrastructure as Code"];

        const overallScore = (
            communicationScore * 0.2 + 
            technicalScore * 0.3 + 
            confidenceScore * 0.2 + 
            behavioralFitScore * 0.15 + 
            problemSolvingScore * 0.15
        );

        return {
            overallScore: parseFloat(overallScore.toFixed(1)),
            communicationScore: parseFloat(communicationScore.toFixed(1)),
            technicalScore,
            confidenceScore: parseFloat(confidenceScore.toFixed(1)),
            behavioralFitScore,
            problemSolvingScore,
            starBreakdown: {
                situation: 9,
                task: 8,
                action: 8.5,
                result: 7,
            },
            enhancedAnswers,
            missingConcepts,
            feedbackReport: "You demonstrated strong technical command and structured your answers well using the STAR method. However, your confidence score was slightly affected by inconsistent eye contact and frequent use of filler words.",
            strengths: ["Technical Depth", "Structured Communication", "Role Relevance"],
            weaknesses: ["Filler Word Usage", "Quantifying Impact", "Eye Contact Consistency"],
            improvementPlan: "1. Practice answers in front of a mirror or camera to improve eye contact.\n2. Use 'active pauses' instead of filler words like 'um' or 'like'.\n3. Ensure every 'Result' in your STAR answers includes a metric (e.g., 'increased performance by 20%').",
            voiceMetrics: {
                pace: Math.round(avgPace),
                tone: voiceMetrics[0]?.tone || "Professional"
            },
            bodyLanguageMetrics: {
                eyeContactScore: Math.round(avgEyeContact),
                posture: videoMetrics[0]?.posture || "Good"
            }
        };
=======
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
>>>>>>> origin/v0.5
    }
}
