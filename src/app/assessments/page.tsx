import React from 'react';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from '@/lib/db';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
    Target, CheckCircle2, Clock, Plus,
    BarChart3, Calendar, ChevronRight
} from 'lucide-react';
import styles from './assessments.module.css';

export default async function AssessmentsPage() {
    const session = await getServerSession(authOptions as any) as any;
    if (!session?.user) redirect('/auth/signin');

    let assessments: any[] = [];
    try {
        if (session.user.id !== "fallback-user-id") {
            assessments = await prisma.assessment.findMany({
                where: { userId: session.user.id },
                orderBy: { createdAt: 'desc' }
            });
        }
    } catch (e: any) {
        console.error('Failed to fetch assessments:', e.message);
    }

    const completed = assessments.filter(a => a.status === 'Completed').length;
    const avgScore = assessments.filter(a => a.score !== null).length
        ? Math.round(assessments.filter(a => a.score !== null).reduce((s, a) => s + (a.score || 0), 0) / assessments.filter(a => a.score !== null).length)
        : null;

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1>Assessments</h1>
                    <p>Track your skill assessments and proficiency tests</p>
                </div>
                <button className={styles.newBtn}>
                    <Plus size={16} /> New Assessment
                </button>
            </div>

            {/* Summary Cards */}
            <div className={styles.summaryRow}>
                <div className={styles.summaryCard}>
                    <Target size={20} className={styles.cardIcon} />
                    <div>
                        <div className={styles.cardValue}>{assessments.length}</div>
                        <div className={styles.cardLabel}>Total Assessments</div>
                    </div>
                </div>
                <div className={styles.summaryCard}>
                    <CheckCircle2 size={20} className={styles.cardIcon} />
                    <div>
                        <div className={styles.cardValue}>{completed}</div>
                        <div className={styles.cardLabel}>Completed</div>
                    </div>
                </div>
                <div className={styles.summaryCard}>
                    <BarChart3 size={20} className={styles.cardIcon} />
                    <div>
                        <div className={styles.cardValue}>{avgScore !== null ? `${avgScore}%` : '--'}</div>
                        <div className={styles.cardLabel}>Avg Score</div>
                    </div>
                </div>
                <div className={styles.summaryCard}>
                    <Clock size={20} className={styles.cardIcon} />
                    <div>
                        <div className={styles.cardValue}>{assessments.length - completed}</div>
                        <div className={styles.cardLabel}>In Progress</div>
                    </div>
                </div>
            </div>

            {/* Assessment List */}
            {assessments.length === 0 ? (
                <div className={styles.emptyState}>
                    <Target size={52} className={styles.emptyIcon} />
                    <h2>No assessments yet</h2>
                    <p>
                        Start your first skill assessment to get a detailed breakdown of your proficiency and personalized improvement tips.
                    </p>
                    <Link href="/quiz" className={styles.startQuizBtn}>
                        Try Knowledge Quizzes Instead
                    </Link>
                </div>
            ) : (
                <div className={styles.list}>
                    {assessments.map((assessment: any) => (
                        <div key={assessment.id} className={styles.card}>
                            <div className={styles.cardLeft}>
                                <div className={styles.iconBox}>
                                    <Target size={20} />
                                </div>
                                <div className={styles.cardInfo}>
                                    <h3>{assessment.title}</h3>
                                    <div className={styles.cardMeta}>
                                        <span>
                                            <Calendar size={13} />
                                            {new Date(assessment.createdAt).toLocaleDateString('en-US', {
                                                month: 'short', day: 'numeric', year: 'numeric'
                                            })}
                                        </span>
                                        <span className={`${styles.statusBadge} ${assessment.status === 'Completed' ? styles.statusCompleted : styles.statusProgress}`}>
                                            {assessment.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.cardRight}>
                                {assessment.score !== null ? (
                                    <div className={styles.scoreBadge}>
                                        <span className={styles.scoreNum}>{Math.round(assessment.score)}</span>
                                        <span className={styles.scoreMax}>%</span>
                                    </div>
                                ) : (
                                    <span className={styles.naScore}>--</span>
                                )}
                                <ChevronRight size={18} className={styles.chevron} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
