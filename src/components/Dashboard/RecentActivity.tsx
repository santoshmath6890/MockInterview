"use client";

import React, { useState } from 'react';
import { ChevronRight, Video, HelpCircle, FileText, Target } from 'lucide-react';
import styles from './RecentActivity.module.css';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

export interface ActivityItem {
    id: string;
    type: 'interview' | 'quiz' | 'resume' | 'assessment';
    title: string;
    timestamp: Date;
    status: 'Completed' | 'In Progress' | 'Draft';
    score?: number;
    quizId?: string; // Added for linking
}

interface RecentActivityProps {
    activities: ActivityItem[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
    const [filter, setFilter] = useState<'all' | 'interview' | 'quiz' | 'assessment' | 'resume'>('all');

    const filteredActivities = activities.filter(a => filter === 'all' || a.type === filter);

    const counts = {
        all: activities.length,
        interview: activities.filter(a => a.type === 'interview').length,
        quiz: activities.filter(a => a.type === 'quiz').length,
        assessment: activities.filter(a => a.type === 'assessment').length,
        resume: activities.filter(a => a.type === 'resume').length,
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'interview': return <Video size={18} />;
            case 'quiz': return <HelpCircle size={18} />;
            case 'resume': return <FileText size={18} />;
            case 'assessment': return <Target size={18} />;
            default: return <HelpCircle size={18} />;
        }
    };

    const getColor = (type: string) => {
        switch (type) {
            case 'interview': return { bg: 'rgba(59, 130, 246, 0.15)', text: '#3b82f6' };
            case 'quiz': return { bg: 'rgba(168, 85, 247, 0.15)', text: '#a855f7' };
            case 'resume': return { bg: 'rgba(249, 115, 22, 0.15)', text: '#f97316' };
            case 'assessment': return { bg: 'rgba(16, 185, 129, 0.15)', text: '#10b981' };
            default: return { bg: 'rgba(255, 255, 255, 0.1)', text: '#fff' };
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <h2>Recent Activity</h2>
                    <p>Your learning journey</p>
                </div>
                <button className={styles.viewAll}>
                    View All <ChevronRight size={16} />
                </button>
            </div>

            <div className={styles.filters}>
                <button 
                    className={`${styles.filterBtn} ${filter === 'all' ? styles.activeFilter : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All <span className={styles.badge}>{counts.all}</span>
                </button>
                <button 
                    className={`${styles.filterBtn} ${filter === 'interview' ? styles.activeFilter : ''}`}
                    onClick={() => setFilter('interview')}
                >
                    Interviews {counts.interview > 0 && <span className={styles.badge}>{counts.interview}</span>}
                </button>
                <button 
                    className={`${styles.filterBtn} ${filter === 'quiz' ? styles.activeFilter : ''}`}
                    onClick={() => setFilter('quiz')}
                >
                    Quizzes {counts.quiz > 0 && <span className={styles.badge}>{counts.quiz}</span>}
                </button>
                <button 
                    className={`${styles.filterBtn} ${filter === 'assessment' ? styles.activeFilter : ''}`}
                    onClick={() => setFilter('assessment')}
                >
                    Assessments {counts.assessment > 0 && <span className={styles.badge}>{counts.assessment}</span>}
                </button>
                <button 
                    className={`${styles.filterBtn} ${filter === 'resume' ? styles.activeFilter : ''}`}
                    onClick={() => setFilter('resume')}
                >
                    Resumes {counts.resume > 0 && <span className={styles.badge}>{counts.resume}</span>}
                </button>
            </div>

            <div className={styles.dateLabel}>TODAY</div>

            <div className={styles.activityList}>
                {filteredActivities.length > 0 ? (
                    filteredActivities.map((activity) => {
                        const colors = getColor(activity.type);
                        const href = activity.type === 'quiz' && activity.status === 'Completed'
                            ? `/quiz/${activity.quizId}/results/${activity.id}`
                            : activity.type === 'interview' && activity.status === 'Completed'
                            ? `/dashboard/interviews/${activity.id}` // Placeholder for interview results
                            : '#';

                        return (
                            <Link 
                                key={activity.id} 
                                href={href} 
                                className={styles.activityItem}
                                style={{ cursor: href === '#' ? 'default' : 'pointer' }}
                            >
                                <div className={styles.iconBox} style={{ background: colors.bg, color: colors.text }}>
                                    {getIcon(activity.type)}
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.itemTitle}>
                                        <h4>{activity.title}</h4>
                                        {activity.score !== undefined && (
                                            <span className={styles.score}>
                                                {activity.score}%
                                            </span>
                                        )}
                                    </div>
                                    <div className={styles.itemMeta}>
                                        <span className={styles.type}>{activity.type}</span>
                                        <span className={styles.dot} />
                                        <span>{formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}</span>
                                        <span className={styles.dot} />
                                        <div className={styles.status}>
                                            <span 
                                                className={styles.statusDot} 
                                                style={{ background: activity.status === 'Completed' ? '#10b981' : '#f59e0b' }} 
                                            />
                                            {activity.status}
                                        </div>
                                    </div>
                                </div>
                                {href !== '#' && <ChevronRight size={18} className={styles.chevron} />}
                            </Link>
                        );
                    })
                ) : (
                    <div className={styles.emptyState}>No activities found for this filter.</div>
                )}
            </div>
        </div>
    );
};

export default RecentActivity;
