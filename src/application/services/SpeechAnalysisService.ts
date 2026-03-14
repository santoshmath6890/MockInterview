export interface SpeechMetrics {
    tone: "Professional" | "Nervous" | "Confident" | "Monotone";
    pace: number; // Words per minute
    fillerWords: string[];
    clarity: number; // 0-100
}

export class SpeechAnalysisService {
    public static analyzeSpeech(text: string, durationSeconds: number): SpeechMetrics {
        const words = text.split(/\s+/).filter(w => w.length > 0);
        const wordCount = words.length;
        
        // Calculate Pace (WPM)
        const pace = Math.round((wordCount / durationSeconds) * 60) || 0;
        
        // Detect Filler Words
        const fillerList = ["um", "uh", "like", "basically", "actually", "so"];
        const detectedFillers = words.filter(w => fillerList.includes(w.toLowerCase()));
        
        // Determine Tone (Heuristic for now)
        let tone: SpeechMetrics["tone"] = "Professional";
        if (detectedFillers.length > 3) tone = "Nervous";
        if (pace > 160) tone = "Nervous";
        if (pace < 100 && pace > 0) tone = "Monotone";
        if (pace >= 130 && pace <= 150 && detectedFillers.length < 2) tone = "Confident";
        
        // Basic Clarity Score
        const clarity = Math.min(100, Math.max(0, 100 - (detectedFillers.length * 5)));

        return {
            tone,
            pace,
            fillerWords: detectedFillers,
            clarity
        };
    }
}
