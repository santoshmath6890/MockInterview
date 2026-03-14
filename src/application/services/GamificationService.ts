export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlocked: boolean;
}

export interface UserProgress {
    streak: number;
    totalInterviews: number;
    badges: Badge[];
    readinessScore: number;
}

export class GamificationService {
    private static MOCK_PROGRESS: UserProgress = {
        streak: 5,
        totalInterviews: 12,
        readinessScore: 78,
        badges: [
            { id: '1', name: 'First Step', description: 'Completed your first mock interview.', icon: '🎯', unlocked: true },
            { id: '2', name: 'Communication Pro', description: 'Achieved 5/5 in clarity for 3 sessions.', icon: '🗣️', unlocked: true },
            { id: '3', name: 'Week Warrior', description: 'Maintain a 7-day interview streak.', icon: '🔥', unlocked: false },
            { id: '4', name: 'Technical Titan', description: 'Scored 9+ in a Lead SWE interview.', icon: '💻', unlocked: false },
        ]
    };

    public static getProgress(): UserProgress {
        // In a real app, this would fetch from a DB
        return this.MOCK_PROGRESS;
    }

    public static async recordInterviewCompletion(score: number): Promise<UserProgress> {
        this.MOCK_PROGRESS.totalInterviews += 1;
        this.MOCK_PROGRESS.readinessScore = Math.min(100, this.MOCK_PROGRESS.readinessScore + (score / 10));
        return this.MOCK_PROGRESS;
    }
}
