'use client';

import React, { useState, useEffect } from 'react';
import { 
    MessageCircle, 
    X, 
    Sparkles, 
    TrendingUp, 
    Target, 
    ChevronRight,
    Zap,
    Trophy,
    Flame,
    Send
} from 'lucide-react';
import styles from './AICareerCoach.module.css';

interface Recommendation {
    id: string;
    type: 'coding' | 'interview' | 'resume' | 'path';
    title: string;
    description: string;
    actionLabel: string;
    link: string;
}

export default function AICareerCoach() {
    const [isOpen, setIsOpen] = useState(false);
    const [recommendations, setRecommendations] = useState<Recommendation[]>([
        {
            id: '1',
            type: 'coding',
            title: 'Practice Binary Search',
            description: 'You missed an edge case in your last coding session. Practice 2 medium problems.',
            actionLabel: 'Go to Coding Mode',
            link: '/interviews/room?mode=coding'
        },
        {
            id: '2',
            type: 'resume',
            title: 'Improve Resume Keywords',
            description: 'Your resume is missing "Cloud Architecture" which is high in demand for Senior roles.',
            actionLabel: 'Update Resume',
            link: '/resume'
        }
    ]);

    return (
        <div className={`${styles.coachWrapper} ${isOpen ? styles.open : ''}`}>
            {/* Toggle Button */}
            {!isOpen && (
                <button 
                    className={styles.toggleBtn}
                    onClick={() => setIsOpen(true)}
                    title="AI Career Coach"
                >
                    <div className={styles.pulseRing}></div>
                    <Sparkles size={24} />
                </button>
            )}

            {/* Coach Panel */}
            <div className={styles.panel}>
                <header className={styles.panelHeader}>
                    <div className={styles.headerTitle}>
                        <Sparkles size={18} color="var(--primary-blue)" />
                        <h3>AI Career Coach</h3>
                    </div>
                    <button onClick={() => setIsOpen(false)} className={styles.closeBtn}>
                        <X size={18} />
                    </button>
                </header>

                <div className={styles.panelContent}>
                    {/* Progress Snapshot */}
                    <div className={styles.snapshot}>
                        <div className={styles.stat} title="Preparation Streak">
                            <Flame size={16} color="#f97316" />
                            <span>5 Day Streak</span>
                        </div>
                        <div className={styles.divider} />
                        <div className={styles.stat} title="Total Points">
                            <Trophy size={16} color="#f59e0b" />
                            <span>1,240 XP</span>
                        </div>
                    </div>

                    <div className={styles.insightSummary}>
                        <div className={styles.insightIcon}><TrendingUp size={16} /></div>
                        <p>Your technical score improved by <strong>12%</strong> this week. Focus on System Design next.</p>
                    </div>

                    <h4 className={styles.sectionTitle}>Smart Recommendations</h4>
                    <div className={styles.recommendationList}>
                        {recommendations.map((rec) => (
                            <div key={rec.id} className={`${styles.recCard} ${styles[rec.type]}`}>
                                <div className={styles.recIcon}>
                                    {rec.type === 'coding' ? <Zap size={14} /> : <Target size={14} />}
                                </div>
                                <div className={styles.recBody}>
                                    <h5>{rec.title}</h5>
                                    <p>{rec.description}</p>
                                    <a href={rec.link} className={styles.recAction} onClick={(e) => { e.preventDefault(); window.location.href = rec.link; }}>
                                        {rec.actionLabel} <ChevronRight size={14} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.coachChatPromo}>
                        <p>Ask me anything about your career journey...</p>
                        <div className={styles.chatInputMock}>
                            <span>Type your question...</span>
                            <Send size={14} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
