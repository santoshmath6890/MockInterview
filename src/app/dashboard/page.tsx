import React from 'react';
import Link from 'next/link';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import styles from './Dashboard.module.css';
import Analytics from '@/components/Analytics/Analytics';
import { GamificationService } from '@/application/services/GamificationService';
<<<<<<< HEAD
import { AnalyticsService } from '@/application/services/AnalyticsService';
import { redirect } from 'next/navigation';
import ResumeWidget from '@/components/Dashboard/ResumeWidget';
import PracticeWidget from '@/components/Dashboard/PracticeWidget';
import { Mic, BarChart2, AlertCircle } from 'lucide-react';

async function getDashboardData(userId: string | undefined) {
    if (!userId) {
        return { user: null, interviewCount: 0, formattedTrends: [], summary: "Please sign in.", skills: undefined, commMetrics: null };
    }

    try {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) return { user: null, interviewCount: 0, formattedTrends: [], summary: "User not found.", skills: undefined, commMetrics: null };

        const interviews = await prisma.interview.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });

        const interviewCount = interviews.length;
        const trends = AnalyticsService.generatePerformanceTrends(interviews.slice(0, 7).reverse());
        const formattedTrends = trends.map(t => ({ name: t.date.split('-').slice(1).join('/'), score: t.overallScore }));
        const summary = AnalyticsService.getProgressSummary(interviews);
        const lastInterview = interviews[0];

        const skills = lastInterview ? [
            { name: "Technical", score: (lastInterview.technicalScore || 0) * 10 },
            { name: "Communication", score: (lastInterview.communicationScore || 0) * 10 },
            { name: "Confidence", score: (lastInterview.confidenceScore || 0) * 10 },
        ] : undefined;

        // Communication performance from last interview messages
        let commMetrics = null;
        if (lastInterview) {
            const messages = await prisma.message.findMany({
                where: { interviewId: lastInterview.id, role: 'user' },
                orderBy: { timestamp: 'asc' }
            });

            if (messages.length > 0) {
                const avgPace = messages.filter(m => m.speechPace).reduce((a, m) => a + (m.speechPace || 0), 0) / (messages.filter(m => m.speechPace).length || 1);
                const avgEye = messages.filter(m => m.eyeContactScore).reduce((a, m) => a + (m.eyeContactScore || 0), 0) / (messages.filter(m => m.eyeContactScore).length || 1);
                const fillerTotal = messages.reduce((a, m) => a + (m.fillerWords || 0), 0);
                const tones = messages.map(m => m.voiceTone).filter(Boolean);
                const toneMode = tones.length ? tones.sort((a, b) => tones.filter(v => v === a).length - tones.filter(v => v === b).length).pop() : 'Professional';

                commMetrics = {
                    speechPace: Math.round(avgPace) || 0,
                    eyeContact: Math.round(avgEye) || 0,
                    fillerWords: fillerTotal,
                    tone: toneMode,
                    commScore: (lastInterview.communicationScore || 0) * 10,
                    msgCount: messages.length,
                };
            }
        }

        (user as any).interviews = interviews;
        return { user, interviewCount, formattedTrends, summary, skills, commMetrics };
    } catch (error) {
        console.error("Dashboard data fetch failed:", error);
        return {
            user: { id: userId, name: "Candidate", interviews: [] } as any,
            interviewCount: 0, formattedTrends: [], summary: "Error loading data.", skills: undefined, commMetrics: null
        };
    }
=======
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
>>>>>>> origin/v0.5
}

const Dashboard = async () => {
    const session = await getServerSession(authOptions as any) as any;
<<<<<<< HEAD
    if (!session?.user) redirect("/auth/signin");

    const { user, interviewCount, formattedTrends, summary, skills, commMetrics } = await getDashboardData(session.user.id);
    const progress = GamificationService.getProgress();

    const stats = [
        { label: 'Interviews Done', value: interviewCount.toString(), trend: interviewCount > 0 ? 'Active' : 'Get Started' },
        { label: 'Overall Readiness', value: `${user?.readinessScore?.toFixed(0) || 0}%`, trend: 'Target: 90%' },
        { label: '🔥 Streak', value: `${user?.streakCount || 0} Days`, trend: 'Keep going!' },
        { label: 'Latest Score', value: user?.interviews[0]?.overallScore?.toFixed(1) || 'N/A', trend: 'Latest session' },
=======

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
>>>>>>> origin/v0.5
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className="animate-fade-in">Welcome back, {session.user.name || 'Candidate'}! 🚀</h1>
<<<<<<< HEAD
                <p className={styles.subtitle}>Your AI-powered interview command centre.</p>
            </header>

            {/* Stats Row */}
=======
                <p className={styles.subtitle}>Track your progress and prep for your next big role.</p>
            </header>

>>>>>>> origin/v0.5
            <section className={styles.statsGrid}>
                {stats.map((stat, idx) => (
                    <div key={idx} className={`${styles.statCard} glass animate-fade-in`}>
                        <span className={styles.statLabel}>{stat.label}</span>
                        <span className={styles.statValue}>{stat.value}</span>
                        {stat.trend && <span className={styles.statTrend}>{stat.trend}</span>}
                    </div>
                ))}
            </section>

<<<<<<< HEAD
            {/* Main Dashboard Grid */}
            <section className={styles.mainGrid}>
                {/* LEFT: Charts + Communication */}
                <div className={styles.leftColumn}>
                    <Analytics
                        trendData={formattedTrends.length > 0 ? formattedTrends : undefined}
                        summary={summary}
                        skills={skills}
                    />

                    {/* Communication Performance Panel */}
                    <div className={`${styles.commCard} glass animate-fade-in`}>
                        <div className={styles.commHeader}>
                            <h3><Mic size={18} /> Communication Performance</h3>
                            {commMetrics && <span className={styles.commBadge}>From Last Interview</span>}
                        </div>
                        {!commMetrics ? (
                            <div className={styles.commEmpty}>
                                <AlertCircle size={32} style={{ opacity: 0.3 }} />
                                <p>Complete a voice interview to see your communication breakdown here.</p>
                                <Link href="/interviews/start" className={styles.commLink}>Start Speaking →</Link>
                            </div>
                        ) : (
                            <div className={styles.commGrid}>
                                <div className={styles.commMetric}>
                                    <div className={styles.commVal} style={{ color: commMetrics.speechPace > 80 && commMetrics.speechPace < 170 ? '#4caf50' : 'var(--primary-orange)' }}>
                                        {commMetrics.speechPace}
                                    </div>
                                    <div className={styles.commLabel}>WPM (Speech Pace)</div>
                                    <div className={styles.commSub}>Ideal: 120–160 WPM</div>
                                </div>
                                <div className={styles.commMetric}>
                                    <div className={styles.commVal} style={{ color: commMetrics.eyeContact > 70 ? '#4caf50' : 'var(--primary-orange)' }}>
                                        {commMetrics.eyeContact}%
                                    </div>
                                    <div className={styles.commLabel}>Eye Contact</div>
                                    <div className={styles.commSub}>Target: {'>'} 70%</div>
                                </div>
                                <div className={styles.commMetric}>
                                    <div className={styles.commVal} style={{ color: commMetrics.fillerWords < 3 ? '#4caf50' : '#ff5252' }}>
                                        {commMetrics.fillerWords}
                                    </div>
                                    <div className={styles.commLabel}>Filler Words</div>
                                    <div className={styles.commSub}>Target: {'<'} 3 total</div>
                                </div>
                                <div className={styles.commMetric}>
                                    <div className={styles.commVal} style={{ color: 'var(--primary-blue)', fontSize: '20px' }}>
                                        {commMetrics.tone}
                                    </div>
                                    <div className={styles.commLabel}>Detected Tone</div>
                                    <div className={styles.commSub}>Across {commMetrics.msgCount} responses</div>
                                </div>

                                {/* Communication Score Bar */}
                                <div className={styles.commScoreRow}>
                                    <span>Communication Score</span>
                                    <div className={styles.commBar}>
                                        <div className={styles.commFill} style={{ width: `${commMetrics.commScore}%`, background: commMetrics.commScore > 70 ? '#4caf50' : 'var(--primary-orange)' }} />
                                    </div>
                                    <span className={styles.commScoreVal}>{commMetrics.commScore.toFixed(0)}%</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Achievements */}
=======
            <section className={styles.mainGrid}>
                <div className={styles.leftColumn}>
                    <Analytics />

>>>>>>> origin/v0.5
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

<<<<<<< HEAD
                {/* RIGHT: Action Card + History + Resume + Practice */}
                <div className={styles.rightColumn}>
                    <div className={`${styles.actionCard} glass shadow-premium`}>
                        <h2>Ready for another round?</h2>
                        <p>Simulate a real interview with adaptive AI and get multimodal feedback.</p>
=======
                <div className={styles.rightColumn}>
                    <div className={`${styles.actionCard} glass shadow-premium`}>
                        <h2>Ready for another round?</h2>
                        <p>Polish your skills with a simulated interview session.</p>
>>>>>>> origin/v0.5
                        <Link href="/interviews/start">
                            <button className="premium-btn" style={{ marginTop: '16px' }}>Start Mock Interview</button>
                        </Link>
                    </div>

<<<<<<< HEAD
                    {/* RESUME WIDGET */}
                    <ResumeWidget />

                    {/* PRACTICE WIDGET */}
                    <PracticeWidget />

                    {/* Interview History */}
                    <div className={`${styles.historyCard} glass`}>
                        <div className={styles.historyHeader}>
                            <h3>Interview History</h3>
=======
                    <div className={`${styles.historyCard} glass`}>
                        <div className={styles.historyHeader}>
                            <h3>Recent History</h3>
>>>>>>> origin/v0.5
                            <Link href="/interviews" className={styles.viewAll}>View All</Link>
                        </div>
                        <div className={styles.historyList}>
                            {user?.interviews.length === 0 ? (
<<<<<<< HEAD
                                <p className={styles.emptyText}>No interviews yet. Take your first one to see history!</p>
                            ) : (
                                user?.interviews.slice(0, 5).map((interview: any) => (
=======
                                <p className={styles.emptyText}>No interviews yet.</p>
                            ) : (
                                user?.interviews.map((interview) => (
>>>>>>> origin/v0.5
                                    <Link href={`/interviews/report/${interview.id}`} key={interview.id} className={styles.historyItem}>
                                        <div className={styles.historyInfo}>
                                            <span className={styles.historyRole}>{interview.role}</span>
                                            <span className={styles.historyDate}>
                                                {new Date(interview.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className={styles.historyScore}>
<<<<<<< HEAD
                                            <span className={styles.scoreVal}>{interview.overallScore?.toFixed(1) || '0.0'}</span>
=======
                                            <span className={styles.scoreVal}>{interview.overallScore?.toFixed(1)}</span>
>>>>>>> origin/v0.5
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
