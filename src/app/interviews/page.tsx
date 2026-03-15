import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";
import {
    Calendar,
    ChevronRight,
    BarChart3,
    Clock,
    Award,
    Search,
    Filter
} from "lucide-react";
import styles from "./Interviews.module.css";
import { redirect } from "next/navigation";

<<<<<<< HEAD
async function getInterviews(userId: string | undefined) {
    if (!userId) return [];
    try {
        return await prisma.interview.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" }
        });
    } catch (e) {
        console.error("Failed to fetch interviews:", e);
        return [];
    }
=======
async function getInterviews(userId: string) {
    return await prisma.interview.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" }
    });
>>>>>>> origin/v0.5
}

export default async function InterviewsPage() {
    const session = await getServerSession(authOptions as any) as any;

    if (!session?.user) {
        redirect("/auth/signin");
    }

    const interviews = await getInterviews(session.user.id);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <h1 className="gradient-text">Interview History</h1>
                    <p>Track your progress and review past performance reports</p>
                </div>
                <Link href="/interviews/start" className="premium-btn">
                    Start New Session
                </Link>
            </div>

            <div className={styles.filters}>
                <div className={styles.searchBar}>
                    <Search size={18} />
                    <input type="text" placeholder="Search roles or feedback..." />
                </div>
                <div className={styles.filterOptions}>
                    <button className={styles.filterBtn}>
                        <Filter size={16} /> All Roles
                    </button>
                    <button className={styles.filterBtn}>
                        <Clock size={16} /> Latest
                    </button>
                </div>
            </div>

            <div className={styles.listWrapper}>
                {interviews.length === 0 ? (
                    <div className={`${styles.emptyState} glass`}>
                        <BarChart3 size={48} />
                        <h3>No interviews yet</h3>
                        <p>Complete your first mock interview to see your detailed analysis here.</p>
                        <Link href="/interviews/start" className="premium-btn">
                            Launch Your First Interview
                        </Link>
                    </div>
                ) : (
                    <div className={styles.interviewList}>
                        {interviews.map((interview: any) => (
                            <div key={interview.id} className={`${styles.interviewCard} glass`}>
                                <div className={styles.cardMain}>
                                    <div className={styles.roleIcon}>
                                        <Award size={24} />
                                    </div>
                                    <div className={styles.info}>
                                        <h3>{interview.role}</h3>
                                        <div className={styles.meta}>
                                            <span className={styles.metaItem}>
                                                <Calendar size={14} />
                                                {new Date(interview.createdAt).toLocaleDateString(undefined, {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                            <span className={styles.metaItem}>
                                                <BarChart3 size={14} />
                                                {interview.difficulty} Level
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.scoreSection}>
                                    <div className={styles.scoreBadge}>
                                        <span className={styles.scoreVal}>{interview.overallScore?.toFixed(1) || "N/A"}</span>
                                        <span className={styles.scoreMax}>/10</span>
                                    </div>
                                    <Link href={`/interviews/report/${interview.id}`} className={styles.viewReportBtn}>
                                        Review Report <ChevronRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
