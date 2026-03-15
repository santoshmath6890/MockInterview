"use client";

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './Analytics.module.css';

<<<<<<< HEAD
interface TrendEntry {
    name: string;
    score: number;
}

interface AnalyticsProps {
    trendData?: TrendEntry[];
    skills?: { name: string; score: number }[];
    summary?: string;
}

const defaultData = [
=======
const data = [
>>>>>>> origin/v0.5
    { name: 'Mon', score: 6.5 },
    { name: 'Tue', score: 7.2 },
    { name: 'Wed', score: 7.0 },
    { name: 'Thu', score: 8.4 },
    { name: 'Fri', score: 8.1 },
    { name: 'Sat', score: 8.9 },
    { name: 'Sun', score: 9.1 },
];

<<<<<<< HEAD
const Analytics: React.FC<AnalyticsProps> = ({ trendData = defaultData, skills, summary }) => {
=======
const Analytics = () => {
>>>>>>> origin/v0.5
    return (
        <div className={`${styles.container} glass`}>
            <div className={styles.header}>
                <h3 className="gradient-text">Interview Performance Trend</h3>
<<<<<<< HEAD
                <p>{summary || "Your average score is calculated based on your recent 7 sessions."}</p>
=======
                <p>Your average score has increased by 15% this week! 💹</p>
>>>>>>> origin/v0.5
            </div>

            <div className={styles.chartWrapper}>
                <ResponsiveContainer width="100%" height={260}>
<<<<<<< HEAD
                    <AreaChart data={trendData}>
=======
                    <AreaChart data={data}>
>>>>>>> origin/v0.5
                        <defs>
                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--primary-blue)" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="var(--primary-blue)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                        />
                        <YAxis
                            hide
                            domain={[0, 10]}
                        />
                        <Tooltip
                            contentStyle={{ background: 'var(--surface-light)', border: '1px solid var(--glass-border)', color: 'white' }}
                            itemStyle={{ color: 'var(--primary-orange)' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="score"
                            stroke="var(--primary-blue)"
                            fillOpacity={1}
                            fill="url(#colorScore)"
                            strokeWidth={3}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className={styles.skillStats}>
<<<<<<< HEAD
                {skills ? (
                    skills.map((skill, idx) => (
                        <div key={idx} className={styles.skillItem}>
                            <span>{skill.name}</span>
                            <div className={styles.progress}>
                                <div className={styles.bar} style={{ width: `${skill.score}%` }}></div>
                            </div>
                        </div>
                    ))
                ) : (
                    <>
                        <div className={styles.skillItem}>
                            <span>Problem Solving</span>
                            <div className={styles.progress}><div className={styles.bar} style={{ width: '92%' }}></div></div>
                        </div>
                        <div className={styles.skillItem}>
                            <span>System Design</span>
                            <div className={styles.progress}><div className={styles.bar} style={{ width: '74%' }}></div></div>
                        </div>
                        <div className={styles.skillItem}>
                            <span>Communication</span>
                            <div className={styles.progress}><div className={styles.bar} style={{ width: '85%' }}></div></div>
                        </div>
                    </>
                )}
=======
                <div className={styles.skillItem}>
                    <span>Problem Solving</span>
                    <div className={styles.progress}><div className={styles.bar} style={{ width: '92%' }}></div></div>
                </div>
                <div className={styles.skillItem}>
                    <span>System Design</span>
                    <div className={styles.progress}><div className={styles.bar} style={{ width: '74%' }}></div></div>
                </div>
                <div className={styles.skillItem}>
                    <span>Communication</span>
                    <div className={styles.progress}><div className={styles.bar} style={{ width: '85%' }}></div></div>
                </div>
>>>>>>> origin/v0.5
            </div>
        </div>
    );
};

export default Analytics;
