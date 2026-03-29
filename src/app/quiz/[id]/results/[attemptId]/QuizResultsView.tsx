"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
    Trophy, 
    Clock, 
    Target, 
    ChevronDown, 
    ChevronUp, 
    CheckCircle2, 
    XCircle, 
    RotateCcw, 
    LayoutDashboard,
    TrendingUp
} from 'lucide-react';
import styles from './results.module.css';

interface QuestionReview {
    id: string;
    text: string;
    userAnswer: string;
    correctAnswer: string;
    explanation: string;
    isCorrect: boolean;
}

interface QuizResultsProps {
    quizId: string;
    quizTitle: string;
    score: number;
    timeSpent: number;
    correctCount: number;
    incorrectCount: number;
    avgScore: number;
    reviews: QuestionReview[];
}

const QuizResultsView: React.FC<QuizResultsProps> = ({
    quizId,
    quizTitle,
    score,
    timeSpent,
    correctCount,
    incorrectCount,
    avgScore,
    reviews
}) => {
    const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s}s`;
    };

    const toggleQuestion = (id: string) => {
        setExpandedQuestion(expandedQuestion === id ? null : id);
    };

    return (
        <div className={styles.container}>
            <div className={styles.summaryCard}>
                <div className={styles.scoreCircle}>
                    {/* Simplified score display for now */}
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke={score >= 70 ? "#22c55e" : "#ef4444"} strokeWidth="8" 
                            strokeDasharray={`${score * 2.827} 282.7`} strokeLinecap="round" />
                    </svg>
                    <div className={styles.scoreLabel} style={{ position: 'absolute', transform: 'rotate(0)' }}>
                        <span className={styles.scoreValue}>{Math.round(score)}%</span>
                        <span className={styles.scoreText}>Your Score</span>
                    </div>
                </div>

                <div className={styles.messageArea}>
                    <span className={`${styles.badge} ${score >= 70 ? styles.greatJob : styles.needsImprovement}`}>
                        {score >= 70 ? 'Great Job!' : 'Keep Learning'}
                    </span>
                    <h1>{score >= 70 ? 'Quiz Mastered' : 'Nice Effort!'}</h1>
                    <p style={{ color: '#94a3b8' }}>Review the fundamentals and try again for a higher score.</p>
                </div>
            </div>

            <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                    <span className={styles.metricValue}>{correctCount}</span>
                    <span className={styles.metricLabel}>Correct</span>
                </div>
                <div className={styles.metricCard}>
                    <span className={styles.metricValue}>{incorrectCount}</span>
                    <span className={styles.metricLabel}>Incorrect</span>
                </div>
                <div className={styles.metricCard}>
                    <span className={styles.metricValue}>{formatTime(timeSpent)}</span>
                    <span className={styles.metricLabel}>Total Time</span>
                </div>
                <div className={styles.metricCard}>
                    <span className={styles.metricValue}>{Math.round(timeSpent / (correctCount + incorrectCount))}s</span>
                    <span className={styles.metricLabel}>Avg. per Question</span>
                </div>
            </div>

            <div className={styles.benchmarkSection}>
                <div className={styles.benchmarkHeader}>
                    <TrendingUp size={20} />
                    <span>How You Compare</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '20px' }}>Your performance against the average score for this category.</p>
                
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                        <span style={{ color: '#fff' }}>Your Score: {Math.round(score)}%</span>
                        <span style={{ color: '#94a3b8' }}>Average: {Math.round(avgScore)}%</span>
                    </div>
                    <div className={styles.barContainer}>
                        <div className={styles.bar} style={{ width: `${score}%`, background: score >= avgScore ? '#22c55e' : '#ef4444' }} />
                    </div>
                </div>
            </div>

            <div className={styles.reviewSection}>
                <h2>Question Review</h2>
                <div className={styles.reviewList}>
                    {reviews.map((review, idx) => (
                        <div key={review.id} className={styles.questionItem}>
                            <div className={styles.questionHeader} onClick={() => toggleQuestion(review.id)}>
                                <div className={styles.statusIcon}>
                                    {review.isCorrect 
                                        ? <CheckCircle2 className={styles.correct} size={20} />
                                        : <XCircle className={styles.incorrect} size={20} />
                                    }
                                </div>
                                <div className={styles.questionTitle}>
                                    Q{idx + 1}. {review.text}
                                </div>
                                <div className={styles.expandIcon}>
                                    {expandedQuestion === review.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>
                            </div>

                            {expandedQuestion === review.id && (
                                <div className={styles.expandedBody}>
                                    <div className={`${styles.optionChip} ${review.isCorrect ? styles.correctAnswer : styles.userPick}`}>
                                        <span style={{ fontWeight: 600 }}>Your Answer:</span> {review.userAnswer}
                                    </div>
                                    {!review.isCorrect && (
                                        <div className={`${styles.optionChip} ${styles.correctAnswer}`}>
                                            <span style={{ fontWeight: 600 }}>Correct Answer:</span> {review.correctAnswer}
                                        </div>
                                    )}

                                    <div className={styles.explanationBox}>
                                        <span className={styles.explanationTitle}>Deep Learning</span>
                                        <p className={styles.explanationText}>{review.explanation}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.actions}>
                <Link href={`/quiz/${quizId}`} className={`${styles.actionBtn} ${styles.primary}`}>
                    <RotateCcw size={18} />
                    Retake Quiz
                </Link>
                <Link href="/dashboard" className={`${styles.actionBtn} ${styles.secondary}`}>
                    <LayoutDashboard size={18} />
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default QuizResultsView;
