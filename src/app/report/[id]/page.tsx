"use client";

import React, { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import styles from './Report.module.css';

const ReportPage = () => {
    const params = useParams();
    const sessionId = params?.id;

    const radarData = [
        { subject: 'Confidence', A: 85, fullMark: 100 },
        { subject: 'Technical Depth', A: 72, fullMark: 100 },
        { subject: 'Clarity', A: 90, fullMark: 100 },
        { subject: 'STAR Format', A: 65, fullMark: 100 },
        { subject: 'Relevance', A: 88, fullMark: 100 },
    ];

    const sentimentData = [
        { name: 'Engaged', value: 80, color: 'var(--primary-blue)' },
        { name: 'Hesitant', value: 15, color: 'var(--primary-orange)' },
        { name: 'Neutral', value: 5, color: 'var(--text-secondary)' },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className="gradient-text">Detailed Session Report</h1>
                <p>Session ID: {sessionId} • March 9, 2026</p>
            </header>

            <div className={styles.grid}>
                {/* 1. Skill Radar Analysis */}
                <div className={`${styles.card} glass animate-fade-in`}>
                    <h3>Skill Radar Analysis</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                                <Radar
                                    name="Interviewee"
                                    dataKey="A"
                                    stroke="var(--primary-blue)"
                                    fill="var(--primary-blue)"
                                    fillOpacity={0.5}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 2. Sentiment/Engagement Breakdown */}
                <div className={`${styles.card} glass animate-fade-in`}>
                    <h3>Tone & Confidence (%)</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={sentimentData} layout="vertical">
                                <XAxis type="number" hide domain={[0, 100]} />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-primary)' }} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ background: 'var(--surface-light)', border: 'none', color: 'white' }} />
                                <Bar dataKey="value" radius={[0, 10, 10, 0]}>
                                    {sentimentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 3. AI Insights & STAR Breakdown */}
                <div className={`${styles.card} ${styles.fullWidth} glass animate-fade-in`}>
                    <h3>AI Performance Insights (STAR Format)</h3>
                    <div className={styles.starTimeline}>
                        <div className={styles.starStep}>
                            <div className={styles.starLabel}>S</div>
                            <div className={styles.starContent}>
                                <h4>Situation</h4>
                                <p>You clearly articulated the context of the project. Good use of specific names and timelines.</p>
                                <span className={styles.scoreBadge}>9.0/10</span>
                            </div>
                        </div>
                        <div className={styles.starStep}>
                            <div className={styles.starLabel}>T</div>
                            <div className={styles.starContent}>
                                <h4>Task</h4>
                                <p>Defined the problem accurately but could have specified the constraints earlier.</p>
                                <span className={styles.scoreBadge}>7.5/10</span>
                            </div>
                        </div>
                        <div className={styles.starStep}>
                            <div className={styles.starLabel}>A</div>
                            <div className={styles.starContent}>
                                <h4>Action</h4>
                                <p>You focused a lot on "we" instead of "I." Try to highlight your personal contribution more.</p>
                                <span className={styles.scoreBadge}>6.5/10</span>
                            </div>
                        </div>
                        <div className={styles.starStep}>
                            <div className={styles.starLabel}>R</div>
                            <div className={styles.starContent}>
                                <h4>Result</h4>
                                <p>Strong closing with metrics (e.g., 20% latency reduction). This is your strongest point.</p>
                                <span className={styles.scoreBadge}>9.5/10</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.cta}>
                <button className="premium-btn">Share PDF Report</button>
            </div>
        </div>
    );
};

export default ReportPage;
