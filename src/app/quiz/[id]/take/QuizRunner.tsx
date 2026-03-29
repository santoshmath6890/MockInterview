"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, X, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './runner.module.css';

interface Question {
    id: string;
    text: string;
    options: string[];
    difficulty: string;
}

interface QuizRunnerProps {
    quizId: string;
    quizTitle: string;
    questions: Question[];
    timeLimitMinutes: number | null;
}

const QuizRunner: React.FC<QuizRunnerProps> = ({ quizId, quizTitle, questions, timeLimitMinutes }) => {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [timeLeft, setTimeLeft] = useState<number | null>(
        timeLimitMinutes ? timeLimitMinutes * 60 : null
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

    const currentQuestion = questions[currentIndex];
    const progress = ((currentIndex + 1) / questions.length) * 100;

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const handleSubmit = useCallback(async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/quiz/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    quizId,
                    answers,
                    timeSpent: timeLimitMinutes ? (timeLimitMinutes * 60 - (timeLeft || 0)) : 0
                })
            });

            const result = await response.json();
            if (result.success) {
                router.push(`/quiz/${quizId}/results/${result.attemptId}`);
            } else {
                alert('Failed to submit quiz. Please try again.');
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('An error occurred during submission.');
            setIsSubmitting(false);
        }
    }, [quizId, answers, timeLimitMinutes, timeLeft, isSubmitting, router]);

    useEffect(() => {
        if (timeLeft === null) return;
        if (timeLeft <= 0) {
            handleSubmit();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => (prev !== null ? prev - 1 : null));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, handleSubmit]);

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            handleSubmit();
        }
    };

    const selectOption = (option: string) => {
        setAnswers(prev => ({
            ...prev,
            [currentQuestion.id]: option
        }));
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.titleArea}>
                    <div className={styles.quizInfo}>
                        {quizTitle}
                        <span style={{ color: '#475569', margin: '0 8px' }}>•</span>
                        Q {currentIndex + 1} of {questions.length}
                    </div>
                </div>
                
                <div className={styles.progressBarContainer}>
                    <div className={styles.progressBar} style={{ width: `${progress}%` }} />
                </div>

                <div className={styles.timerBox}>
                    <Clock size={16} />
                    <span>{timeLeft !== null ? formatTime(timeLeft) : 'No Limit'}</span>
                </div>

                <button className={styles.exitBtn} onClick={() => router.back()}>
                    <X size={18} />
                    Exit
                </button>
            </header>

            <div className={styles.questionCard}>
                <div className={styles.questionText}>
                    {currentQuestion.text}
                </div>

                <div className={styles.optionsGrid}>
                    {currentQuestion.options.map((option, idx) => (
                        <button
                            key={idx}
                            className={`${styles.optionCard} ${answers[currentQuestion.id] === option ? styles.selected : ''}`}
                            onClick={() => selectOption(option)}
                        >
                            <div className={styles.optionLabel}>
                                {String.fromCharCode(65 + idx)}
                            </div>
                            <div className={styles.optionText}>{option}</div>
                        </button>
                    ))}
                </div>

                <footer className={styles.footer}>
                    <button 
                        className={styles.nextBtn}
                        onClick={handleNext}
                        disabled={!answers[currentQuestion.id] || isSubmitting}
                    >
                        {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                        <ChevronRight size={18} />
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default QuizRunner;
