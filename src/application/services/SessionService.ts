import { ROLE_PROMPTS, RoleKey } from "@/ai/prompts/roles";
import { SpeechAnalysisService, SpeechMetrics } from "./SpeechAnalysisService";
import { VideoAnalysisService, VideoMetrics } from "./VideoAnalysisService";
import { EvaluationService, EvaluationResult } from "./EvaluationService";

export interface Message {
    role: "ai" | "user";
    content: string;
    timestamp: string;
    metrics?: {
        voice?: SpeechMetrics;
        video?: VideoMetrics;
    };
}

export interface SessionState {
    role: RoleKey;
    level: "Junior" | "Senior" | "Lead";
    industry?: string;
    type?: string;
    company?: string;
    difficulty?: string;
    messages: Message[];
    isTyping: boolean;
    score: number;
    voiceMetrics: SpeechMetrics[];
    videoMetrics: VideoMetrics[];
}

export class SessionService {
    private state: SessionState;
    private resumeText?: string;

    constructor(
        role: RoleKey, 
        level: SessionState["level"], 
        resumeText?: string, 
        industry?: string, 
        type?: string,
        company?: string,
        difficulty?: string
    ) {
        this.resumeText = resumeText;
        this.state = {
            role,
            level,
            industry,
            type,
            company,
            difficulty,
            messages: [
                {
                    role: "ai",
                    content: ROLE_PROMPTS[role].initialQuestion,
                    timestamp: new Date().toISOString(),
                },
            ],
            isTyping: false,
            score: 0,
            voiceMetrics: [],
            videoMetrics: [],
        };
    }

    public getState(): SessionState {
        return { ...this.state };
    }

    public async addUserMessage(
        content: string, 
        durationSeconds: number = 20, 
        videoLandmarks?: any
    ): Promise<SessionState> {
        // Run Real-time Multimodal Analysis
        const voice = SpeechAnalysisService.analyzeSpeech(content, durationSeconds);
        const video = videoLandmarks ? VideoAnalysisService.analyzeFrame(videoLandmarks) : VideoAnalysisService.getMockMetrics();

        this.state.voiceMetrics.push(voice);
        this.state.videoMetrics.push(video);

        this.state.messages.push({
            role: "user",
            content,
            timestamp: new Date().toISOString(),
            metrics: { voice, video }
        });

        this.state.isTyping = true;

        try {
            const response = await fetch("/api/interview", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    role: this.state.role,
                    level: this.state.level,
                    industry: this.state.industry,
                    type: this.state.type,
                    company: this.state.company,
                    difficulty: this.state.difficulty,
                    messages: this.state.messages,
                    resumeText: this.resumeText,
                    lastAnswerScore: voice.clarity // Use speech clarity as a proxy for answer quality
                }),
            });

            if (!response.ok) throw new Error("AI response failed");

            const data = await response.json();

            this.state.messages.push({
                role: "ai",
                content: data.content,
                timestamp: new Date().toISOString(),
            });

            // Update Real-time Overall Score based on metrics
            this.state.score = (voice.clarity / 10 + video.confidenceScore / 10) / 2;
        } catch (e) {
            this.state.messages.push({
                role: "ai",
                content: "I'm having a bit of trouble connecting to my brain right now... Could you try repeating that?",
                timestamp: new Date().toISOString(),
            });
        } finally {
            this.state.isTyping = false;
        }

        return this.getState();
    }

    public async endSession(): Promise<EvaluationResult> {
        return await EvaluationService.evaluateSession(
            this.state.messages,
            this.state.voiceMetrics,
            this.state.videoMetrics
        );
    }
}
