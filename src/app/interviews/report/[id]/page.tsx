import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
    CheckCircle2,
    ArrowLeft,
    Download,
    Share2,
    Trophy,
    Target,
    MessageSquare,
    Zap
} from "lucide-react";
import styles from "./ReportPage.module.css";

async function getInterview(id: string) {
<<<<<<< HEAD
    try {
        return await prisma.interview.findUnique({
            where: { id },
            include: { messages: { orderBy: { timestamp: "asc" } } }
        });
    } catch (e) {
        console.error("Failed to fetch interview report:", e);
        return null;
    }
=======
    return await prisma.interview.findUnique({
        where: { id },
        include: { messages: { orderBy: { timestamp: "asc" } } }
    });
>>>>>>> origin/v0.5
}

export default async function ReportPage({ params }: { params: { id: string } }) {
    const interview = await getInterview(params.id);

    if (!interview) {
        notFound();
    }

    const { evaluationData } = interview as any;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.backLink}>
                    <Link href="/dashboard">
                        <ArrowLeft size={18} /> Back to Dashboard
                    </Link>
                </div>
                <div className={styles.actions}>
                    <button className={styles.secondaryBtn}><Download size={18} /> Save PDF</button>
                    <button className={styles.primaryBtn}><Share2 size={18} /> Share Report</button>
                </div>
            </div>

            <div className={styles.heroSection}>
                <div className={styles.mainScore}>
                    <div className={styles.scoreCircle}>
                        <svg viewBox="0 0 36 36" className={styles.circularChart}>
                            <path className={styles.circleBg}
                                d="M18 2.0845
                                    a 15.9155 15.9155 0 0 1 0 31.831
                                    a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path className={styles.circle}
                                strokeDasharray={`${(interview.overallScore || 0) * 10}, 100`}
                                d="M18 2.0845
                                    a 15.9155 15.9155 0 0 1 0 31.831
                                    a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                        </svg>
                        <div className={styles.scoreContent}>
                            <span className={styles.scoreNum}>{interview.overallScore?.toFixed(1) || "0.0"}</span>
                            <span className={styles.scoreLabel}>Overall</span>
                        </div>
                    </div>
                </div>

                <div className={styles.heroInfo}>
                    <div className={styles.roleTag}>{interview.role} Interview</div>
                    <h1>Interview Performance Report</h1>
                    <p className={styles.dateText}>
                        Conducted on {new Date(interview.createdAt).toLocaleDateString(undefined, {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                        })}
                    </p>

                    <div className={styles.badgeRow}>
                        {(interview.overallScore || 0) >= 8 && (
                            <div className={styles.achievement}>
                                <Trophy size={16} /> Elite Communicator
                            </div>
                        )}
                        <div className={styles.difficulty}>
                            <Zap size={16} /> {interview.difficulty} Level
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.grid}>
                <section className={`${styles.card} ${styles.starSection} glass`}>
                    <h3><Target size={20} /> STAR Method Breakdown</h3>
                    <div className={styles.starGrid}>
                        <div className={styles.starItem}>
                            <label>SITUATIONAL</label>
                            <div className={styles.barContainer}>
                                <div className={styles.barFill} style={{ width: `${evaluationData.situation * 10}%` }}></div>
                            </div>
                            <span>{evaluationData.situation}/10</span>
                        </div>
                        <div className={styles.starItem}>
                            <label>TASK FOCUS</label>
                            <div className={styles.barContainer}>
                                <div className={styles.barFill} style={{ width: `${evaluationData.task * 10}%` }}></div>
                            </div>
                            <span>{evaluationData.task}/10</span>
                        </div>
                        <div className={styles.starItem}>
                            <label>ACTION STEPS</label>
                            <div className={styles.barContainer}>
                                <div className={styles.barFill} style={{ width: `${evaluationData.action * 10}%` }}></div>
                            </div>
                            <span>{evaluationData.action}/10</span>
                        </div>
                        <div className={styles.starItem}>
                            <label>RESULT DRIVEN</label>
                            <div className={styles.barContainer}>
                                <div className={styles.barFill} style={{ width: `${evaluationData.result * 10}%` }}></div>
                            </div>
                            <span>{evaluationData.result}/10</span>
                        </div>
                    </div>
                </section>

                <section className={`${styles.card} ${styles.feedbackSection} glass`}>
                    <h3><MessageSquare size={20} /> AI Feedback Summary</h3>
                    <p className={styles.feedbackText}>{interview.feedback}</p>
                    <div className={styles.recommendations}>
                        <h4>Key Improvements:</h4>
                        <ul>
<<<<<<< HEAD
                            {(interview as any).improvementPlan.split('\n').map((item: string, idx: number) => (
                                <li key={idx}><CheckCircle2 size={16} /> {item.replace(/^\d+\.\s*/, '')}</li>
                            ))}
=======
                            <li><CheckCircle2 size={16} /> Use more specific metrics (%, hours, $) to quantify results.</li>
                            <li><CheckCircle2 size={16} /> Elaborate more on the technical "Action" taken.</li>
                            <li><CheckCircle2 size={16} /> Maintain strong eye contact (if on video).</li>
>>>>>>> origin/v0.5
                        </ul>
                    </div>
                </section>
            </div>

<<<<<<< HEAD
            <section className={`${styles.card} ${styles.enhancedSection} glass`}>
                <div className={styles.sectionHeader}>
                    <h3><Zap size={20} color="var(--primary-orange)" /> AI Answer Enhancement</h3>
                    <span className={styles.premiumTag}>PREMIUM INSIGHT</span>
                </div>
                <p className={styles.sectionSubtitle}>We analyzed your responses and generated stronger, high-impact alternatives.</p>
                
                <div className={styles.enhancementList}>
                    {evaluationData.enhancedAnswers?.map((item: any, idx: number) => (
                        <div key={idx} className={styles.enhancementCard}>
                            <div className={styles.enhancedTop}>
                                <div className={styles.impactBadge}>{item.impactLevel} Impact</div>
                                <div className={styles.logicLabel}>{item.logic}</div>
                            </div>
                            <div className={styles.qaSplit}>
                                <div className={styles.qaItem}>
                                    <label>Question</label>
                                    <p>{item.question}</p>
                                </div>
                                <div className={styles.qaItem}>
                                    <label>Your Answer</label>
                                    <p className={styles.originalText}>{item.original}</p>
                                </div>
                                <div className={styles.qaItem}>
                                    <label>Ideal AI Response</label>
                                    <div className={styles.enhancedBox}>
                                        <p>{item.enhanced}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={`${styles.card} ${styles.conceptsSection} glass`}>
                <h3><Target size={20} /> Technical Concept Gaps</h3>
                <p>Based on your target role, our AI detected these missing technical concepts in your answers:</p>
                <div className={styles.conceptGrid}>
                    {evaluationData.missingConcepts?.map((concept: string, idx: number) => (
                        <div key={idx} className={styles.conceptChip}>
                            <div className={styles.conceptDot}></div>
                            <span>{concept}</span>
                        </div>
                    ))}
                </div>
            </section>

=======
>>>>>>> origin/v0.5
            <section className={`${styles.card} ${styles.transcriptSection} glass`}>
                <h3>Session Transcript</h3>
                <div className={styles.transcriptList}>
                    {interview.messages.map((m, i) => (
                        <div key={i} className={`${styles.msgItem} ${m.role === 'ai' ? styles.aiMsg : styles.userMsg}`}>
                            <div className={styles.msgHeader}>
                                <span className={styles.roleName}>{m.role === 'ai' ? 'Interviewer' : 'You'}</span>
                                <span className={styles.msgTime}>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <p className={styles.msgContent}>{m.content}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
