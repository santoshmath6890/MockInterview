import React from 'react';
import Link from 'next/link';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import styles from './Dashboard.module.css';
import Analytics from '@/components/Analytics/Analytics';
import { GamificationService } from '@/application/services/GamificationService';
import { redirect } from 'next/navigation';
import { Calendar, Award, BarChart3, Clock } from 'lucide-react';

async function getDashboardData(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            interviews: {
                orderBy: { createdAt: 'desc' },
                take: 5
            }
        }
    });

    const interviewCount = await prisma.interview.count({
        where: { userId }
    });

    return {
        user,
        interviewCount
    };
}

const Dashboard = async () => {
    const session = await getServerSession(authOptions as any) as any;

    if (!session?.user) {
        redirect("/auth/signin");
    }

    const { user, interviewCount } = await getDashboardData(session.user.id);
    const progress = GamificationService.getProgress(); // Still used for badges for now

    const stats = [
        { label: 'Interviews Completed', value: interviewCount.toString(), trend: '+2 this week' },
        { label: 'Overall Performance', value: user?.readinessScore?.toFixed(1) || '0.0', trend: '+5%' },
        { label: '🔥 Current Streak', value: `${user?.streakCount || 0} Days`, trend: 'Go for 7!' },
        { label: 'Readiness Score', value: `${user?.readinessScore?.toFixed(0) || 0}%`, trend: 'Improving' },
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className="animate-fade-in">Welcome back, {session.user.name || 'Candidate'}! 🚀</h1>
                <p className={styles.subtitle}>Track your progress and prep for your next big role.</p>
            </header>

            <section className={styles.statsGrid}>
                {stats.map((stat, idx) => (
                    <div key={idx} className={`${styles.statCard} glass animate-fade-in`}>
                        <span className={styles.statLabel}>{stat.label}</span>
                        <span className={styles.statValue}>{stat.value}</span>
                        {stat.trend && <span className={styles.statTrend}>{stat.trend}</span>}
                    </div>
                ))}
            </section>

            <section className={styles.mainGrid}>
                <div className={styles.leftColumn}>
                    <Analytics />

                    <div className={`${styles.milestones} glass animate-fade-in`}>
                        <h3 className="gradient-text">Recent Achievements 🏆</h3>
                        <div className={styles.badgeGrid}>
                            {progress.badges.map((badge) => (
                                <div key={badge.id} className={`${styles.badgeCard} ${!badge.unlocked ? styles.lockedBadge : ''}`}>
                                    <div className={styles.badgeIcon}>{badge.icon}</div>
                                    <div className={styles.badgeText}>
                                        <h4>{badge.name}</h4>
                                        <p>{badge.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={styles.rightColumn}>
                    <div className={`${styles.actionCard} glass shadow-premium`}>
                        <h2>Ready for another round?</h2>
                        <p>Polish your skills with a simulated interview session.</p>
                        <Link href="/interviews/start">
                            <button className="premium-btn" style={{ marginTop: '16px' }}>Start Mock Interview</button>
                        </Link>
                    </div>

                    <div className={`${styles.historyCard} glass`}>
                        <div className={styles.historyHeader}>
                            <h3>Recent History</h3>
                            <Link href="/interviews" className={styles.viewAll}>View All</Link>
                        </div>
                        <div className={styles.historyList}>
                            {user?.interviews.length === 0 ? (
                                <p className={styles.emptyText}>No interviews yet.</p>
                            ) : (
                                user?.interviews.map((interview) => (
                                    <Link href={`/interviews/report/${interview.id}`} key={interview.id} className={styles.historyItem}>
                                        <div className={styles.historyInfo}>
                                            <span className={styles.historyRole}>{interview.role}</span>
                                            <span className={styles.historyDate}>
                                                {new Date(interview.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className={styles.historyScore}>
                                            <span className={styles.scoreVal}>{interview.overallScore?.toFixed(1)}</span>
                                            <span className={styles.scoreMax}>/10</span>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
