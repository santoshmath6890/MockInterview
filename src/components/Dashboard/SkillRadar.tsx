"use client";

import React from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import styles from './SkillRadar.module.css';

interface SkillData {
    subject: string;
    A: number;
    fullMark: number;
}

const data: SkillData[] = [
    { subject: 'DSA', A: 85, fullMark: 100 },
    { subject: 'System Design', A: 65, fullMark: 100 },
    { subject: 'DBMS', A: 90, fullMark: 100 },
    { subject: 'OS', A: 70, fullMark: 100 },
    { subject: 'Behavioral', A: 95, fullMark: 100 },
    { subject: 'Coding', A: 75, fullMark: 100 },
];

export default function SkillRadar() {
    return (
        <div className={`${styles.container} glass`}>
            <div className={styles.header}>
                <h3>Technical Proficiency Radar</h3>
                <p>Based on your last 10 sessions</p>
            </div>
            
            <div className={styles.chartWrapper}>
                <ResponsiveContainer width="100%" height={250}>
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
                        <PolarAngleAxis 
                            dataKey="subject" 
                            tick={{ fill: '#94a3b8', fontSize: 11 }} 
                        />
                        <Radar
                            name="Candidate"
                            dataKey="A"
                            stroke="var(--primary-blue)"
                            fill="var(--primary-blue)"
                            fillOpacity={0.4}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            <div className={styles.insights}>
                <div className={styles.insightItem}>
                    <span className={styles.label}>Top Strength:</span>
                    <span className={styles.value} style={{ color: '#10b981' }}>Behavioral</span>
                </div>
                <div className={styles.insightItem}>
                    <span className={styles.label}>Focus Area:</span>
                    <span className={styles.value} style={{ color: '#f59e0b' }}>System Design</span>
                </div>
            </div>
        </div>
    );
}
