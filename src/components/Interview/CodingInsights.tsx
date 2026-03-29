'use client';

import React, { useState } from 'react';
import { 
    Zap, 
    ShieldAlert, 
    Clock, 
    Box, 
    Lightbulb, 
    ChevronRight, 
    MessageSquare, 
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import styles from './CodingInsights.module.css';

export interface Hint {
    level: number;
    title: string;
    content: string;
}

interface CodingInsightsProps {
    code: string;
    analysis?: {
        timeComplexity: string;
        spaceComplexity: string;
        optimization: string;
        edgeCases: string[];
    };
    hints: Hint[];
    onGetHint: (level: number) => void;
}

export default function CodingInsights({ code, analysis, hints, onGetHint }: CodingInsightsProps) {
    const [activeTab, setActiveTab] = useState<'review' | 'hints'>('review');
    const [revealedHints, setRevealedHints] = useState<number[]>([]);

    const handleRevealHint = (level: number) => {
        if (!revealedHints.includes(level)) {
            setRevealedHints([...revealedHints, level]);
            onGetHint(level);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.tabs}>
                <button 
                    className={`${styles.tab} ${activeTab === 'review' ? styles.active : ''}`}
                    onClick={() => setActiveTab('review')}
                >
                    <ShieldAlert size={14} /> AI Reviewer
                </button>
                <button 
                    className={`${styles.tab} ${activeTab === 'hints' ? styles.active : ''}`}
                    onClick={() => setActiveTab('hints')}
                >
                    <Lightbulb size={14} /> Get Hint
                </button>
            </div>

            <div className={styles.content}>
                {activeTab === 'review' ? (
                    <div className={styles.reviewSection}>
                        {analysis ? (
                            <>
                                <div className={styles.metricRow}>
                                    <div className={styles.metric}>
                                        <Clock size={16} color="#3b82f6" />
                                        <div className={styles.metricData}>
                                            <label>Time Complexity</label>
                                            <span>{analysis.timeComplexity}</span>
                                        </div>
                                    </div>
                                    <div className={styles.metric}>
                                        <Box size={16} color="#8b5cf6" />
                                        <div className={styles.metricData}>
                                            <label>Space Complexity</label>
                                            <span>{analysis.spaceComplexity}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.insightCard}>
                                    <header><Zap size={14} /> Optimization Suggestions</header>
                                    <p>{analysis.optimization}</p>
                                </div>

                                <div className={styles.insightCard}>
                                    <header><AlertCircle size={14} /> Potential Edge Cases</header>
                                    <ul className={styles.edgeList}>
                                        {analysis.edgeCases.map((ec, i) => (
                                            <li key={i}>{ec}</li>
                                        ))}
                                    </ul>
                                </div>
                            </>
                        ) : (
                            <div className={styles.emptyState}>
                                <MessageSquare size={32} />
                                <p>Run your code to see AI insights and complexity analysis.</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className={styles.hintsSection}>
                        {[1, 2, 3].map((level) => {
                            const isRevealed = revealedHints.includes(level);
                            const hintData = hints.find(h => h.level === level);

                            return (
                                <div key={level} className={`${styles.hintCard} ${isRevealed ? styles.revealed : ''}`}>
                                    <header>
                                        <span className={styles.levelBadge}>Level {level}</span>
                                        <h4 className={styles.hintTitle}>{level === 1 ? '💡 Idea' : level === 2 ? '⛓️ Approach' : '📝 Pseudocode'}</h4>
                                    </header>
                                    {isRevealed ? (
                                        <p className={styles.hintContent}>{hintData?.content || 'Consulting AI for hint...'}</p>
                                    ) : (
                                        <button 
                                            className={styles.revealBtn}
                                            onClick={() => handleRevealHint(level)}
                                        >
                                            Reveal Hint <ChevronRight size={14} />
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                        <div className={styles.hintWarning}>
                            <AlertCircle size={12} /> Using hints may slightly reduce your problem-solving score.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
