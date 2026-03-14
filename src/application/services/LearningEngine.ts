/**
 * LearningEngine — Category 4: Learning & Improvement Engine
 *
 * Responsibilities:
 * - Generate personalised practice questions based on weakness areas
 * - Recommend curated learning resources per topic
 * - Build a structured improvement roadmap from evaluation data
 */

export interface PracticeQuestion {
    topic: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    question: string;
    idealApproach: string;
    keywordsToInclude: string[];
}

export interface LearningResource {
    title: string;
    type: 'Article' | 'Video' | 'Course' | 'Book';
    url: string;
    estimatedTime: string;
    relevanceScore: number; // 0-100
}

export interface ImprovementTopic {
    skill: string;
    priority: 'High' | 'Medium' | 'Low';
    currentLevel: number; // 0-10
    targetLevel: number; // 0-10
    practiceQuestions: PracticeQuestion[];
    resources: LearningResource[];
}

export interface PersonalisedPlan {
    candidateName?: string;
    targetRole: string;
    weeklyGoalHours: number;
    topics: ImprovementTopic[];
    summaryMessage: string;
}

// ---------------------------------------------------------------------------
// Resource bank — keyed by canonical skill name
// ---------------------------------------------------------------------------
const RESOURCE_BANK: Record<string, LearningResource[]> = {
    'System Design': [
        { title: 'Grokking the System Design Interview', type: 'Course', url: 'https://www.educative.io/courses/grokking-the-system-design-interview', estimatedTime: '20h', relevanceScore: 98 },
        { title: 'System Design Primer (GitHub)', type: 'Article', url: 'https://github.com/donnemartin/system-design-primer', estimatedTime: '8h', relevanceScore: 95 },
        { title: 'Designing Data-Intensive Applications', type: 'Book', url: 'https://dataintensive.net/', estimatedTime: '40h', relevanceScore: 92 },
    ],
    'Behavioral Interviews': [
        { title: 'STAR Method Deep Dive', type: 'Article', url: 'https://www.themuse.com/advice/star-interview-method', estimatedTime: '1h', relevanceScore: 96 },
        { title: 'Amazon Leadership Principles Guide', type: 'Article', url: 'https://www.amazon.jobs/content/en/our-workplace/leadership-principles', estimatedTime: '2h', relevanceScore: 90 },
    ],
    'Data Structures & Algorithms': [
        { title: 'NeetCode 150 Problems', type: 'Course', url: 'https://neetcode.io/practice', estimatedTime: '60h', relevanceScore: 99 },
        { title: 'Dynamic Programming Patterns', type: 'Video', url: 'https://www.youtube.com/watch?v=oBt53YbR9Kk', estimatedTime: '5h', relevanceScore: 94 },
    ],
    'Communication Skills': [
        { title: 'Toastmasters Public Speaking Guide', type: 'Article', url: 'https://www.toastmasters.org/', estimatedTime: '2h', relevanceScore: 85 },
        { title: 'Technical Communication for Engineers', type: 'Course', url: 'https://www.coursera.org/learn/technical-communication', estimatedTime: '10h', relevanceScore: 80 },
    ],
    'Quantifying Impact': [
        { title: 'STAR Method: Quantifying Results', type: 'Article', url: 'https://www.linkedin.com/pulse/how-quantify-your-impact-resume-star-method/', estimatedTime: '1h', relevanceScore: 90 },
    ],
    'default': [
        { title: 'Interview Prep Bootcamp — Exponent', type: 'Course', url: 'https://www.tryexponent.com/', estimatedTime: '15h', relevanceScore: 88 },
    ]
};

// ---------------------------------------------------------------------------
// Practice question bank — keyed by weakness category  
// ---------------------------------------------------------------------------
const PRACTICE_QUESTIONS: Record<string, PracticeQuestion[]> = {
    'Filler Word Usage': [
        { topic: 'Communication', difficulty: 'Easy', question: 'Describe your most recent project in 2 minutes without using any filler words.', idealApproach: 'Structure your answer using Problem → Approach → Outcome. Pause instead of using fillers.', keywordsToInclude: ['structured', 'deliberate', 'outcome-driven'] },
    ],
    'Quantifying Impact': [
        { topic: 'Impact', difficulty: 'Medium', question: 'Tell me about a time you improved a key business metric. What was the measurable impact?', idealApproach: 'Use specific numbers: %, time saved, revenue generated, users impacted.', keywordsToInclude: ['reduced by X%', 'increased by Y%', 'saved Z hours'] },
        { topic: 'Impact', difficulty: 'Hard', question: 'How did you prioritise features on your last project, and what was the quantified outcome?', idealApproach: 'Reference frameworks like RICE or MoSCoW. Include before/after metrics.', keywordsToInclude: ['RICE score', 'A/B test', 'baseline metric'] },
    ],
    'Eye Contact Consistency': [
        { topic: 'Presence', difficulty: 'Easy', question: 'Introduce yourself in 60 seconds while maintaining direct eye contact with the camera.', idealApproach: 'Look directly at the camera lens, not at your own video feed. Slow your delivery.', keywordsToInclude: ['confident', 'direct', 'engaged'] },
    ],
    'System Design': [
        { topic: 'Architecture', difficulty: 'Hard', question: 'Design a URL shortening service that can handle 10 billion clicks per day.', idealApproach: 'Cover: Requirements → High-level design → Data model → Scaling strategy → Bottlenecks.', keywordsToInclude: ['sharding', 'CDN', 'cache invalidation', 'CAP theorem'] },
    ],
    'default': [
        { topic: 'General', difficulty: 'Medium', question: 'Walk me through a challenging technical problem you solved recently.', idealApproach: 'Use the STAR method: Situation → Task → Action → Result (with metrics).', keywordsToInclude: ['refactored', 'optimised', 'delivered', 'impact'] },
    ]
};

// ---------------------------------------------------------------------------
// LearningEngine  
// ---------------------------------------------------------------------------
export class LearningEngine {

    /**
     * Generate a full personalised improvement plan from evaluation weaknesses.
     */
    public static generatePlan(
        weaknesses: string[],
        targetRole: string,
        overallScore: number,
        candidateName?: string
    ): PersonalisedPlan {

        const topics: ImprovementTopic[] = weaknesses.map((weakness, idx) => {
            const priority: 'High' | 'Medium' | 'Low' =
                idx === 0 ? 'High' : idx === 1 ? 'Medium' : 'Low';

            const practiceQuestions =
                PRACTICE_QUESTIONS[weakness] || PRACTICE_QUESTIONS['default'];

            // Map weakness name to closest resource key
            const resourceKey = Object.keys(RESOURCE_BANK).find(k =>
                weakness.toLowerCase().includes(k.toLowerCase()) ||
                k.toLowerCase().includes(weakness.toLowerCase())
            ) || 'default';

            const resources = RESOURCE_BANK[resourceKey] || RESOURCE_BANK['default'];

            return {
                skill: weakness,
                priority,
                currentLevel: Math.round(overallScore * 0.8 + (idx * 0.5)),
                targetLevel: Math.min(10, Math.round(overallScore * 0.8 + (idx * 0.5)) + 2),
                practiceQuestions,
                resources,
            };
        });

        const weeklyGoalHours = overallScore < 6 ? 10 : overallScore < 8 ? 7 : 4;

        return {
            candidateName,
            targetRole,
            weeklyGoalHours,
            topics,
            summaryMessage: `Based on your ${targetRole} interview performance (${overallScore}/10), we've identified ${topics.length} skill area(s) to focus on. Commit to ${weeklyGoalHours} hours/week of deliberate practice to reach your target.`
        };
    }

    /**
     * Generate quick-fire practice questions for a specific topic.
     */
    public static getPracticeQuestionsForTopic(topic: string, count = 3): PracticeQuestion[] {
        const bank = PRACTICE_QUESTIONS[topic] || PRACTICE_QUESTIONS['default'];
        return bank.slice(0, count);
    }

    /**
     * Get curated resources for a specific skill.
     */
    public static getResourcesForSkill(skill: string): LearningResource[] {
        const key = Object.keys(RESOURCE_BANK).find(k =>
            skill.toLowerCase().includes(k.toLowerCase())
        ) || 'default';
        return RESOURCE_BANK[key];
    }
}
