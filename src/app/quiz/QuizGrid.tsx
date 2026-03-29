"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Code2, Globe, Database, LayoutGrid, BookOpen } from 'lucide-react';
import styles from './quiz.module.css';

interface QuizGridProps {
    tab: string;
    history: any[];
    attemptCounts: Record<string, number>;
    staticCategories: any[];
}

export default function QuizGrid({ tab, history, attemptCounts, staticCategories }: QuizGridProps) {
    const getIconInfo = (title: string) => {
        const t = title.toLowerCase();
        if (t.includes('javascript') || t.includes('js')) return { icon: <Code2 size={22} />, className: styles.iconJS };
        if (t.includes('typescript') || t.includes('ts')) return { icon: <Code2 size={22} />, className: styles.iconTS };
        if (t.includes('react')) return { icon: <LayoutGrid size={22} />, className: styles.iconReact };
        if (t.includes('html')) return { icon: <Code2 size={22} />, className: styles.iconHTML };
        if (t.includes('css')) return { icon: <Globe size={22} />, className: styles.iconCSS };
        if (t.includes('python')) return { icon: <ChevronRight size={22} />, className: styles.iconPython }; 
        if (t.includes('java')) return { icon: <BookOpen size={22} />, className: styles.iconJava };
        if (t.includes('sql')) return { icon: <Database size={22} />, className: styles.iconSQL };
        return { icon: <BookOpen size={22} />, className: styles.iconDefault };
    };

    if (tab === 'categories') {
        return (
            <div className={styles.grid}>
                {staticCategories.map((cat: any) => {
                    const { icon, className } = getIconInfo(cat.title);
                    return (
                        <div 
                            key={cat.title} 
                            className={styles.card}
                            onClick={() => {
                                const event = new CustomEvent('openQuizModal', { detail: { category: cat.title } });
                                window.dispatchEvent(event);
                            }}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className={`${styles.iconWrapper} ${className}`}>
                                {icon}
                            </div>
                            <div className={styles.cardInfo}>
                                <h3>{cat.title}</h3>
                                <div className={styles.cardMeta}>
                                    <span>{cat.questions} questions</span>
                                    <span>•</span>
                                    <span>{cat.attempts} attempts</span>
                                </div>
                            </div>
                            <ChevronRight className={styles.chevron} size={18} />
                        </div>
                    );
                })}
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {history.map((quiz: any) => {
                const { icon, className } = getIconInfo(quiz.category);
                return (
                    <Link href={`/quiz/${quiz.id}`} key={quiz.id} className={styles.card}>
                        <div className={`${styles.iconWrapper} ${className}`}>
                            {icon}
                        </div>
                        <div className={styles.cardInfo}>
                            <h3>{quiz.title}</h3>
                            {quiz.description && (
                                <p className={styles.topics}>{quiz.description}</p>
                            )}
                            <div className={styles.cardMeta}>
                                <span>{quiz.totalQuestions || 0} questions</span>
                                <span>•</span>
                                <span>{attemptCounts[quiz.id] || 0} attempts</span>
                            </div>
                        </div>
                        <ChevronRight className={styles.chevron} size={18} />
                    </Link>
                );
            })}
        </div>
    );
}
