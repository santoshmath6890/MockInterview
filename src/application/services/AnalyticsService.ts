export interface AnalyticsEntry {
    date: string;
    overallScore: number;
    communication: number;
    technical: number;
    confidence: number;
}

export class AnalyticsService {
    public static generatePerformanceTrends(history: any[]): AnalyticsEntry[] {
        // In a real app, this would query the DB for past interview scores
        return history.map(item => ({
            date: item.createdAt.toISOString().split('T')[0],
            overallScore: item.overallScore || 0,
            communication: item.communicationScore || 0,
            technical: item.technicalScore || 0,
            confidence: item.confidenceScore || 0,
        }));
    }

    public static analyzeSkillGaps(evaluation: any): string[] {
        // Identifies weaknesses and suggests areas of focus
        return evaluation.weaknesses || ["Cloud Architecture", "System Design", "Conflict Resolution"];
    }

    public static getProgressSummary(history: any[]): string {
        if (history.length < 2) return "Start more interviews to see your progress trends!";
        
        const last = history[0].overallScore;
        const first = history[history.length - 1].overallScore;
        const diff = last - first;
        
        return diff > 0 
            ? `Your overall score has improved by ${diff.toFixed(1)} points over ${history.length} sessions. Keep it up!`
            : `Your scores have been stable. Try focusing on your identified skill gaps to see further improvement.`;
    }
}
