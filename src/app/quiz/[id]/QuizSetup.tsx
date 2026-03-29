"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, Sparkles, Clock, ChevronRight, Info } from 'lucide-react';
import styles from './setup.module.css';

interface QuizSetupProps {
    quizId: string;
    quizTitle: string;
}

const QuizSetup: React.FC<QuizSetupProps> = ({ quizId, quizTitle }) => {
    const router = useRouter();
    const [questionCount, setQuestionCount] = useState(10);
    const [difficulty, setDifficulty] = useState('All Levels');
    const [timeLimit, setTimeLimit] = useState('No Time Limit');
    const [isLoading, setIsLoading] = useState(false);

    const handleStart = () => {
        setIsLoading(true);
        // Navigate to the take quiz page with params
        const params = new URLSearchParams({
            count: questionCount.toString(),
            difficulty,
            timeLimit
        });
        router.push(`/quiz/${quizId}/take?${params.toString()}`);
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.icon}>
                        <BookOpen size={32} />
                    </div>
                    <h1>Configure Your Quiz</h1>
                    <p>Testing your knowledge in {quizTitle}</p>
                </div>

                <div className={styles.section}>
                    <span className={styles.sectionLabel}>Number of Questions</span>
                    <div className={styles.buttonGrid}>
                        {[5, 10, 15, 20].map((count) => (
                            <button
                                key={count}
                                className={`${styles.optionBtn} ${questionCount === count ? styles.selected : ''}`}
                                onClick={() => setQuestionCount(count)}
                            >
                                {count}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.section}>
                    <span className={styles.sectionLabel}>Difficulty Level</span>
                    <select 
                        className={styles.select} 
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                    >
                        <option>All Levels</option>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                    </select>
                </div>

                <div className={styles.section}>
                    <span className={styles.sectionLabel}>Time Limit (Optional)</span>
                    <select 
                        className={styles.select}
                        value={timeLimit}
                        onChange={(e) => setTimeLimit(e.target.value)}
                    >
                        <option>No Time Limit</option>
                        <option>5 Minutes</option>
                        <option>10 Minutes</option>
                        <option>15 Minutes</option>
                        <option>20 Minutes</option>
                    </select>
                </div>

                <div className={styles.infoBox}>
                    <Info size={18} />
                    <span>
                        {timeLimit === 'No Time Limit' 
                            ? `Estimated ${Math.round(questionCount * 1.5)}-${questionCount * 2} min based on ${questionCount} questions`
                            : `Fixed ${timeLimit} for ${questionCount} questions`}
                    </span>
                </div>

                <button 
                    className={styles.startBtn} 
                    onClick={handleStart}
                    disabled={isLoading}
                >
                    {isLoading ? 'Preparing...' : (
                        <>
                            <Sparkles size={20} />
                            Start Quiz ({questionCount} questions)
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default QuizSetup;
