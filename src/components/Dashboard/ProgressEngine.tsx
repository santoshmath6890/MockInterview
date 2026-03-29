'use client';

import React from 'react';
import { 
    TrendingUp, 
    Activity, 
    Zap, 
    Clock, 
    Target, 
    BarChart3,
    ArrowUpRight,
    Search
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './ProgressEngine.module.css';

export default function ProgressEngine() {
    const router = useRouter();
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleInfo}>
                    <Activity size={20} color="var(--primary-blue)" />
                    <h3>Smart Progress Engine</h3>
                </div>
                <div className={styles.timeRange}>Last 30 Days <ChevronDown size={14} /></div>
            </div>

            <div className={styles.mainGrid}>
                {/* Accuracy Card */}
                <div 
                    className={`${styles.statsCard} glass`} 
                    style={{ cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid rgba(16, 185, 129, 0.2)' }}
                    onClick={() => router.push('/practice')}
                    title="Go to Coding Practice"
                >
                    <div className={styles.cardHeader}>
                        <div className={styles.iconBox} style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                            <Target size={18} color="#10b981" />
                        </div>
                        <span className={styles.label}>Coding Accuracy</span>
                    </div>
                    <div className={styles.valueRow}>
                        <span className={styles.value}>84%</span>
                        <span className={styles.trend}><ArrowUpRight size={14} /> +5.2%</span>
                    </div>
                    <div className={styles.miniChart}>
                        <div className={styles.bar} style={{ height: '40%' }}></div>
                        <div className={styles.bar} style={{ height: '60%' }}></div>
                        <div className={styles.bar} style={{ height: '50%' }}></div>
                        <div className={styles.bar} style={{ height: '80%' }}></div>
                        <div className={styles.bar} style={{ height: '70%' }}></div>
                        <div className={styles.bar} style={{ height: '84%' }}></div>
                    </div>
                </div>

                {/* Speed Card */}
                <div className={`${styles.statsCard} glass`}>
                    <div className={styles.cardHeader}>
                        <div className={styles.iconBox} style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
                            <Zap size={18} color="#3b82f6" />
                        </div>
                        <span className={styles.label}>Interview Pace</span>
                    </div>
                    <div className={styles.valueRow}>
                        <span className={styles.value}>92<small>wpm</small></span>
                        <span className={styles.trend}><ArrowUpRight size={14} /> Optimal</span>
                    </div>
                    <div className={styles.gaugeContainer}>
                        <div className={styles.gaugeBackground}></div>
                        <div className={styles.gaugeFill} style={{ transform: 'rotate(120deg)' }}></div>
                        <div className={styles.gaugeValue}>Target</div>
                    </div>
                </div>

                {/* Practice Card */}
                <div className={`${styles.statsCard} glass`}>
                    <div className={styles.cardHeader}>
                        <div className={styles.iconBox} style={{ background: 'rgba(245, 158, 11, 0.1)' }}>
                            <Clock size={18} color="#f59e0b" />
                        </div>
                        <span className={styles.label}>Weekly Practice</span>
                    </div>
                    <div className={styles.valueRow}>
                        <span className={styles.value}>12.5<small>hrs</small></span>
                        <span className={styles.trend}><ArrowUpRight size={14} /> +3h</span>
                    </div>
                    <div className={styles.weekGrid}>
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                            <div key={idx} className={styles.dayCol}>
                                <div className={`${styles.heatBox} ${idx < 5 ? styles.activeHeat : ''}`}></div>
                                <span>{day}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Detailed Skills Analysis */}
            <div className={`${styles.skillsSummary} glass`}>
                <div className={styles.skillsHeader}>
                    <h4>Domain Proficiency</h4>
                    <BarChart3 size={16} />
                </div>
                <div className={styles.skillItems}>
                    {[
                        { label: 'System Design', score: 65, color: '#f59e0b' },
                        { label: 'Data Structures & Algorithms', score: 88, color: '#10b981' },
                        { label: 'React/Frontend', score: 92, color: '#3b82f6' },
                        { label: 'Testing/CI-CD', score: 45, color: '#ef4444' }
                    ].map(skill => (
                        <div key={skill.label} className={styles.skillRow}>
                            <div className={styles.skillInfo}>
                                <span>{skill.label}</span>
                                <span>{skill.score}%</span>
                            </div>
                            <div className={styles.skillBarBg}>
                                <div className={styles.skillBarFill} style={{ width: `${skill.score}%`, background: skill.color }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ChevronDown({ size }: { size: number }) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
}
