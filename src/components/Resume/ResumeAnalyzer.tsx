
'use client';

import React, { useState } from 'react';
import { 
    FileText, 
    Target, 
    CheckCircle2, 
    AlertCircle, 
    Zap, 
    RefreshCcw,
    Sparkles,
    Upload,
    ArrowRight,
    Search,
    ChevronRight,
    ShieldCheck,
    BarChart3
} from 'lucide-react';
import styles from './ResumeAnalyzer.module.css';

export default function ResumeAnalyzer() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);

    const runAnalysis = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setResult({
                overallScore: 84,
                atsCompatibility: 91,
                keywordMatch: 76,
                visualPower: 82,
                strengths: ['Strong action verbs', 'Quantifiable metrics', 'Technical stack matches'],
                weaknesses: ['Missing 3 key skills', 'Summary is too generic', 'No GitHub links'],
                actionItems: [
                    { priority: 'high', task: 'Add Kubernetes and Docker mentioned in JD' },
                    { priority: 'medium', task: 'Rewrite summary to focus on React performance' },
                    { priority: 'low', task: 'Add graduation year for background check' }
                ],
                sectionFeedback: [
                    { name: 'Summary', score: 65, feedback: 'Good start, but lacks specific metrics. Try adding your years of experience.' },
                    { name: 'Experience', score: 92, feedback: 'Excellent use of bullet points and technical achievements.' },
                    { name: 'Skills', score: 78, feedback: 'Very relevant, but missing some modern cloud infrastructure keywords.' }
                ]
            });
            setIsAnalyzing(false);
        }, 2000);
    };

    return (
        <div className={styles.container}>
            {!result ? (
                <div className={styles.uploadState}>
                    <div className={`${styles.dropZone} glass animate-fade-in`}>
                        <div className={styles.iconCircle}><Upload size={32} /></div>
                        <h3>Upload your Resume</h3>
                        <p>PDF, DOCX supported. Or paste text below.</p>
                        <button className="premium-btn" onClick={runAnalysis}>Choose File</button>
                    </div>
                </div>
            ) : (
                <div className={styles.dashboard}>
                    <div className={styles.mainGrid}>
                        {/* LEFT: SCORES */}
                        <div className={`${styles.sidebar} glass`}>
                            <h2 className="gradient-text">Resume Intelligence</h2>
                            <div className={styles.scoreWheel}>
                                <div className={styles.circleProgress}>
                                    <svg viewBox="0 0 36 36">
                                        <circle cx="18" cy="18" r="16" fill="none" className={styles.bc} />
                                        <circle cx="18" cy="18" r="16" fill="none" className={styles.fc} strokeDasharray={`${result.overallScore}, 100`} />
                                    </svg>
                                    <div className={styles.centerText}>
                                        <span className={styles.val}>{result.overallScore}</span>
                                        <span className={styles.lab}>Score</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.miniMetrics}>
                                <div className={styles.mItem}>
                                    <span>ATS Match</span>
                                    <div className={styles.bar}><div style={{width: `${result.atsCompatibility}%`}} /></div>
                                    <span>{result.atsCompatibility}%</span>
                                </div>
                                <div className={styles.mItem}>
                                    <span>Keywords</span>
                                    <div className={styles.bar}><div style={{width: `${result.keywordMatch}%`}} /></div>
                                    <span>{result.keywordMatch}%</span>
                                </div>
                            </div>

                            <button className={styles.reAnalyze} onClick={runAnalysis}>
                                <RefreshCcw size={14} className={isAnalyzing ? styles.spin : ''} /> Re-analyze
                            </button>
                        </div>

                        {/* RIGHT: INSIGHTS */}
                        <div className={styles.insights}>
                            <header className={styles.secHead}>
                                <ShieldCheck size={18} color="#3b82f6" />
                                <h3>AI Action Plans</h3>
                            </header>

                            <div className={styles.actionGrid}>
                                {result.actionItems.map((item: any, i: number) => (
                                    <div key={i} className={`${styles.actionCard} glass`}>
                                        <div className={`${styles.priority} ${styles[item.priority]}`}>
                                            {item.priority.toUpperCase()} IMPACT
                                        </div>
                                        <p>{item.task}</p>
                                        <button className={styles.fixBtn}><Sparkles size={12} /> Auto-Fix</button>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.bottomSections}>
                                <div className={`${styles.infoCard} glass`}>
                                    <h4>Section Breakdown</h4>
                                    <div className={styles.sectionList}>
                                        {result.sectionFeedback.map((s: any, i: number) => (
                                            <div key={i} className={styles.sectionRow}>
                                                <div className={styles.sName}>{s.name}</div>
                                                <div className={styles.sBar}><div style={{width: `${s.score}%`, backgroundColor: s.score > 80 ? '#10b981' : '#f59e0b'}} /></div>
                                                <div className={styles.sScore}>{s.score}%</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className={`${styles.infoCard} glass`}>
                                    <h4>Skills Gap</h4>
                                    <div className={styles.gapTags}>
                                        {['Docker', 'Terraform', 'System Design'].map(t => (
                                            <span key={t} className={styles.gapTag}>{t}</span>
                                        ))}
                                    </div>
                                    <p className={styles.gapText}>Adding these could increase your match score by 12%.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
