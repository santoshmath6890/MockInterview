import { ROLE_PROMPTS, RoleKey } from "@/ai/prompts/roles";

export interface Message {
    role: "ai" | "user";
    content: string;
    timestamp: string;
}

export interface SessionState {
    role: RoleKey;
    level: "Junior" | "Senior" | "Lead";
    messages: Message[];
    isTyping: boolean;
    score: number;
}

export class SessionService {
    private state: SessionState;
    private resumeText?: string;

    constructor(role: RoleKey, level: SessionState["level"], resumeText?: string) {
        this.resumeText = resumeText;
        this.state = {
            role,
            level,
            messages: [
                {
                    role: "ai",
                    content: ROLE_PROMPTS[role].initialQuestion,
                    timestamp: new Date().toISOString(),
                },
            ],
            isTyping: false,
            score: 0,
        };
    }

    public getState(): SessionState {
        return { ...this.state };
    }

    public async addUserMessage(content: string): Promise<SessionState> {
        this.state.messages.push({
            role: "user",
            content,
            timestamp: new Date().toISOString(),
        });
        this.state.isTyping = true;

        try {
            const response = await fetch("/api/interview", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    role: this.state.role,
                    messages: this.state.messages,
                    resumeText: this.resumeText
                }),
            });

            if (!response.ok) throw new Error("AI response failed");

            const data = await response.json();

            this.state.messages.push({
                role: "ai",
                content: data.content,
                timestamp: new Date().toISOString(),
            });
            this.calculateRealTimeScore(content);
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

    private calculateRealTimeScore(userContent: string) {
        // Mock scoring logic for demonstration
        const lengthPenalty = userContent.length < 20 ? -0.5 : 0.5;
        this.state.score = Math.min(10, Math.max(0, this.state.score + lengthPenalty));
    }
}
