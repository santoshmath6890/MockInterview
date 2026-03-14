"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, Zap, ExternalLink, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import styles from './PracticeWidget.module.css';
import type { PersonalisedPlan } from '@/application/services/LearningEngine';

export default function PracticeWidget() {
    const [plan, setPlan] = useState<PersonalisedPlan | null>(null);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [expanded, setExpanded] = useState<number | null>(0);

    useEffect(() => {
        fetch('/api/practice')
            .then(r => r.json())
            .then(data => {
                if (data.plan) setPlan(data.plan);
                else setMessage(data.message || 'Complete an interview to unlock your plan.');
            })
            .catch(() => setMessage('Could not load practice plan.'))
            .finally(() => setIsLoading(false));
    }, []);

    const priorityColor = (p: string) => p === 'High' ? '#ff5252' : p === 'Medium' ? 'var(--primary-orange)' : '#4caf50';
    const diffColor = (d: string) => d === 'Hard' ? '#ff5252' : d === 'Medium' ? 'var(--primary-orange)' : '#4caf50';

    if (isLoading) {
        return (
            <div className={styles.widget}>
                <div className={styles.widgetHeader}><h3>🎯 Practice Weak Skills</h3></div>
                <div className={styles.loading}><div className={styles.spinner}></div><span>Loading your plan...</span></div>
            </div>
        );
    }

    return (
        <div className={styles.widget}>
            <div className={styles.widgetHeader}>
                <h3>🎯 Practice Weak Skills</h3>
                {plan && (
                    <div className={styles.planMeta}>
                        <Clock size={13} /> {plan.weeklyGoalHours}h / week goal
                    </div>
                )}
            </div>

            {!plan ? (
                <div className={styles.empty}>
                    <BookOpen size={40} style={{ opacity: 0.3 }} />
                    <p>{message}</p>
                    <Link href="/interviews/start" className={styles.startLink}>Start Your First Interview →</Link>
                </div>
            ) : (
                <div className={styles.topics}>
                    {plan.topics.map((topic, idx) => (
                        <div key={idx} className={styles.topicCard}>
                            <div className={styles.topicHead} onClick={() => setExpanded(expanded === idx ? null : idx)}>
                                <div className={styles.topicLeft}>
                                    <div className={styles.dot} style={{ background: priorityColor(topic.priority) }} />
                                    <div>
                                        <span className={styles.topicName}>{topic.skill}</span>
                                        <span className={styles.priority} style={{ color: priorityColor(topic.priority) }}>{topic.priority} Priority</span>
                                    </div>
                                </div>
                                <div className={styles.topicRight}>
                                    <div className={styles.track}>
                                        <div className={styles.fill} style={{ width: `${topic.currentLevel * 10}%` }} />
                                    </div>
                                    <span className={styles.level}>{topic.currentLevel}→{topic.targetLevel}</span>
                                    {expanded === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </div>
                            </div>

                            {expanded === idx && (
                                <div className={styles.topicBody}>
                                    {/* Practice Questions */}
                                    {topic.practiceQuestions.map((q, qi) => (
                                        <div key={qi} className={styles.qCard}>
                                            <div className={styles.qTop}>
                                                <span style={{ color: diffColor(q.difficulty), fontSize: '11px', fontWeight: 700 }}>{q.difficulty}</span>
                                                <span className={styles.qTopic}>{q.topic}</span>
                                            </div>
                                            <p className={styles.qText}>{q.question}</p>
                                            <div className={styles.approach}>
                                                <label>Ideal Approach</label>
                                                <p>{q.idealApproach}</p>
                                            </div>
                                            <div className={styles.keywords}>
                                                {q.keywordsToInclude.map((kw, ki) => (
                                                    <span key={ki} className={styles.kw}>{kw}</span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}

                                    {/* Resources */}
                                    <div className={styles.resources}>
                                        {topic.resources.slice(0, 2).map((r, ri) => (
                                            <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" className={styles.resource}>
                                                <span className={styles.resourceType}>{r.type}</span>
                                                <span className={styles.resourceTitle}>{r.title}</span>
                                                <ExternalLink size={12} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
