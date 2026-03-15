import { ROLE_PROMPTS, RoleKey } from "@/ai/prompts/roles";
<<<<<<< HEAD
import { SpeechAnalysisService, SpeechMetrics } from "./SpeechAnalysisService";
import { VideoAnalysisService, VideoMetrics } from "./VideoAnalysisService";
import { EvaluationService, EvaluationResult } from "./EvaluationService";
=======
>>>>>>> origin/v0.5

export interface Message {
    role: "ai" | "user";
    content: string;
    timestamp: string;
<<<<<<< HEAD
    metrics?: {
        voice?: SpeechMetrics;
        video?: VideoMetrics;
    };
=======
>>>>>>> origin/v0.5
}

export interface SessionState {
    role: RoleKey;
    level: "Junior" | "Senior" | "Lead";
<<<<<<< HEAD
    industry?: string;
    type?: string;
    company?: string;
    difficulty?: string;
    messages: Message[];
    isTyping: boolean;
    score: number;
    voiceMetrics: SpeechMetrics[];
    videoMetrics: VideoMetrics[];
=======
    messages: Message[];
    isTyping: boolean;
    score: number;
>>>>>>> origin/v0.5
}

export class SessionService {
    private state: SessionState;
    private resumeText?: string;

<<<<<<< HEAD
    constructor(
        role: RoleKey, 
        level: SessionState["level"], 
        resumeText?: string, 
        industry?: string, 
        type?: string,
        company?: string,
        difficulty?: string
    ) {
=======
    constructor(role: RoleKey, level: SessionState["level"], resumeText?: string) {
>>>>>>> origin/v0.5
        this.resumeText = resumeText;
        this.state = {
            role,
            level,
<<<<<<< HEAD
            industry,
            type,
            company,
            difficulty,
=======
>>>>>>> origin/v0.5
            messages: [
                {
                    role: "ai",
                    content: ROLE_PROMPTS[role].initialQuestion,
                    timestamp: new Date().toISOString(),
                },
            ],
            isTyping: false,
            score: 0,
<<<<<<< HEAD
            voiceMetrics: [],
            videoMetrics: [],
=======
>>>>>>> origin/v0.5
        };
    }

    public getState(): SessionState {
        return { ...this.state };
    }

<<<<<<< HEAD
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

=======
    public async addUserMessage(content: string): Promise<SessionState> {
>>>>>>> origin/v0.5
        this.state.messages.push({
            role: "user",
            content,
            timestamp: new Date().toISOString(),
<<<<<<< HEAD
            metrics: { voice, video }
        });

=======
        });
>>>>>>> origin/v0.5
        this.state.isTyping = true;

        try {
            const response = await fetch("/api/interview", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    role: this.state.role,
<<<<<<< HEAD
                    level: this.state.level,
                    industry: this.state.industry,
                    type: this.state.type,
                    company: this.state.company,
                    difficulty: this.state.difficulty,
                    messages: this.state.messages,
                    resumeText: this.resumeText,
                    lastAnswerScore: voice.clarity // Use speech clarity as a proxy for answer quality
=======
                    messages: this.state.messages,
                    resumeText: this.resumeText
>>>>>>> origin/v0.5
                }),
            });

            if (!response.ok) throw new Error("AI response failed");

            const data = await response.json();

            this.state.messages.push({
                role: "ai",
                content: data.content,
                timestamp: new Date().toISOString(),
            });
<<<<<<< HEAD

            // Update Real-time Overall Score based on metrics
            this.state.score = (voice.clarity / 10 + video.confidenceScore / 10) / 2;
=======
            this.calculateRealTimeScore(content);
>>>>>>> origin/v0.5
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

<<<<<<< HEAD
    public async endSession(): Promise<EvaluationResult> {
        return await EvaluationService.evaluateSession(
            this.state.messages,
            this.state.voiceMetrics,
            this.state.videoMetrics
        );
=======
    private calculateRealTimeScore(userContent: string) {
        // Mock scoring logic for demonstration
        const lengthPenalty = userContent.length < 20 ? -0.5 : 0.5;
        this.state.score = Math.min(10, Math.max(0, this.state.score + lengthPenalty));
>>>>>>> origin/v0.5
    }
}
