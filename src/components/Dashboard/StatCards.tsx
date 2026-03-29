import React from 'react';
import { Layers, CheckCircle2, Trophy, Clock } from 'lucide-react';
import styles from './StatCards.module.css';

interface StatCardsProps {
    totalSessions: number;
    completed: number;
    avgScore: number | string;
    practiceTime: string;
    counts: {
        interviews: number;
        quizzes: number;
        assessments: number;
        resumes: number;
        analyses: number;
        completedInterviews: number;
        completedQuizzes: number;
        completedAssessments: number;
    }
}

const StatCards: React.FC<StatCardsProps> = ({ totalSessions, completed, avgScore, practiceTime, counts }) => {
    return (
        <div className={styles.grid}>
            {/* Total Sessions */}
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <span className={styles.title}>Total Sessions</span>
                    <div className={styles.iconWrapper} style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                        <Layers size={20} />
                    </div>
                </div>
                <div className={styles.value}>{totalSessions}</div>
                <div className={styles.subtitle}>All-time practice sessions</div>
                <div className={styles.footer}>
                    <span>{counts.interviews} Interviews</span>
                    <span>{counts.quizzes} Quizzes</span>
                    <span>{counts.assessments} Assessments</span>
                </div>
            </div>

            {/* Completed */}
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <span className={styles.title}>Completed</span>
                    <div className={styles.iconWrapper} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                        <CheckCircle2 size={20} />
                    </div>
                </div>
                <div className={styles.value}>{completed}</div>
                <div className={styles.subtitle}>Successfully finished</div>
                <div className={styles.footer}>
                    <span>{counts.completedInterviews} Interviews</span>
                    <span>{counts.completedQuizzes} Quizzes</span>
                    <span>{counts.completedAssessments} Assessments</span>
                </div>
            </div>

            {/* Avg Score */}
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <span className={styles.title}>Avg Score</span>
                    <div className={styles.iconWrapper} style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
                        <Trophy size={20} />
                    </div>
                </div>
                <div className={styles.value}>{avgScore}</div>
                <div className={styles.subtitle}>Performance average</div>
                <div className={styles.footer}>
                    <span>{counts.resumes} Resumes</span>
                    <span>{counts.analyses} Analyses</span>
                </div>
            </div>

            {/* Practice Time */}
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <span className={styles.title}>Practice Time</span>
                    <div className={styles.iconWrapper} style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}>
                        <Clock size={20} />
                    </div>
                </div>
                <div className={styles.value}>{practiceTime}</div>
                <div className={styles.subtitle}>Total time invested</div>
            </div>
        </div>
    );
};

export default StatCards;
