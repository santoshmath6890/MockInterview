"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Practice.module.css';
import { BookOpen, ExternalLink, ChevronDown, ChevronUp, Zap, Target, Clock, ArrowLeft } from 'lucide-react';
import type { PersonalisedPlan, ImprovementTopic, PracticeQuestion } from '@/application/services/LearningEngine';

export default function PracticePage() {
    const [plan, setPlan] = useState<PersonalisedPlan | null>(null);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [expandedTopic, setExpandedTopic] = useState<number | null>(0);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const res = await fetch('/api/practice');
                if (res.ok) {
                    const data = await res.json();
                    if (data.plan) {
                        setPlan(data.plan);
                    } else {
                        setMessage(data.message || 'No practice plan available yet.');
                    }
                } else {
                    setMessage('Please sign in to access your personalised practice plan.');
                }
            } catch (e) {
                setMessage('Could not load your practice plan. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchPlan();
    }, []);

    const priorityColor = (p: string) => p === 'High' ? '#ff5252' : p === 'Medium' ? 'var(--primary-orange)' : '#4caf50';
    const difficultyColor = (d: string) => d === 'Hard' ? '#ff5252' : d === 'Medium' ? 'var(--primary-orange)' : '#4caf50';

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Building your personalised practice plan...</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}><ArrowLeft size={18} /> Back to Hub</Link>
                <div>
                    <h1 className="gradient-text">Practice Weak Skills</h1>
                    <p className={styles.subtitle}>Personalised exercises and resources based on your interview performance.</p>
                </div>
            </header>

            {!plan ? (
                <div className={`${styles.emptyState} glass`}>
                    <BookOpen size={64} color="var(--primary-blue)" style={{ opacity: 0.5 }} />
                    <h2>No Plan Yet</h2>
                    <p>{message}</p>
                    <Link href="/interviews/start" className="premium-btn" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '24px' }}>
                        Start Your First Interview
                    </Link>
                </div>
            ) : (
                <>
                    {/* Summary Card */}
                    <div className={`${styles.summaryCard} glass animate-fade-in`}>
                        <div className={styles.summaryLeft}>
                            <div className={styles.planBadge}>Your Plan</div>
                            <h2>{plan.targetRole} Interview Mastery</h2>
                            <p>{plan.summaryMessage}</p>
                        </div>
                        <div className={styles.summaryStats}>
                            <div className={styles.stat}>
                                <div className={styles.statVal}>{plan.weeklyGoalHours}h</div>
                                <div className={styles.statLabel}>Weekly Goal</div>
                            </div>
                            <div className={styles.stat}>
                                <div className={styles.statVal}>{plan.topics.length}</div>
                                <div className={styles.statLabel}>Focus Areas</div>
                            </div>
                            <div className={styles.stat}>
                                <div className={styles.statVal}>{plan.topics.reduce((a, t) => a + t.practiceQuestions.length, 0)}</div>
                                <div className={styles.statLabel}>Practice Qs</div>
                            </div>
                        </div>
                    </div>

                    {/* Topic Cards */}
                    <div className={styles.topicList}>
                        {plan.topics.map((topic, idx) => (
                            <div key={idx} className={`${styles.topicCard} glass animate-fade-in`}>
                                <div
                                    className={styles.topicHeader}
                                    onClick={() => setExpandedTopic(expandedTopic === idx ? null : idx)}
                                >
                                    <div className={styles.topicLeft}>
                                        <div className={styles.priorityDot} style={{ background: priorityColor(topic.priority) }}></div>
                                        <div>
                                            <h3>{topic.skill}</h3>
                                            <span className={styles.priorityLabel} style={{ color: priorityColor(topic.priority) }}>
                                                {topic.priority} Priority
                                            </span>
                                        </div>
                                    </div>
                                    <div className={styles.topicRight}>
                                        <div className={styles.levelBar}>
                                            <div className={styles.levelCurrent} style={{ width: `${topic.currentLevel * 10}%` }}></div>
                                            <div className={styles.levelTarget} style={{ left: `${topic.targetLevel * 10}%` }}></div>
                                        </div>
                                        <span className={styles.levelText}>{topic.currentLevel}/10 → {topic.targetLevel}/10</span>
                                        {expandedTopic === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </div>
                                </div>

                                {expandedTopic === idx && (
                                    <div className={styles.topicBody}>
                                        {/* Practice Questions */}
                                        <div className={styles.section}>
                                            <h4><Zap size={16} /> Practice Questions</h4>
                                            {topic.practiceQuestions.map((q, qIdx) => (
                                                <div key={qIdx} className={styles.questionCard}>
                                                    <div className={styles.qTop}>
                                                        <span className={styles.qDifficulty} style={{ color: difficultyColor(q.difficulty) }}>{q.difficulty}</span>
                                                        <span className={styles.qTopic}>{q.topic}</span>
                                                    </div>
                                                    <p className={styles.qText}>{q.question}</p>
                                                    <div className={styles.idealApproach}>
                                                        <label>Ideal Approach</label>
                                                        <p>{q.idealApproach}</p>
                                                    </div>
                                                    <div className={styles.keywords}>
                                                        {q.keywordsToInclude.map((kw, ki) => (
                                                            <span key={ki} className={styles.kwChip}>{kw}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Resources */}
                                        <div className={styles.section}>
                                            <h4><BookOpen size={16} /> Learning Resources</h4>
                                            <div className={styles.resourceGrid}>
                                                {topic.resources.map((r, rIdx) => (
                                                    <a key={rIdx} href={r.url} target="_blank" rel="noopener noreferrer" className={styles.resourceCard}>
                                                        <div className={styles.resourceTop}>
                                                            <span className={styles.resourceType}>{r.type}</span>
                                                            <ExternalLink size={14} />
                                                        </div>
                                                        <p className={styles.resourceTitle}>{r.title}</p>
                                                        <div className={styles.resourceMeta}>
                                                            <Clock size={12} /> {r.estimatedTime}
                                                            <span className={styles.relevanceScore}>{r.relevanceScore}% match</span>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
