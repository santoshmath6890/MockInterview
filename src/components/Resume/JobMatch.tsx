
import React, { useState } from 'react';
import { 
    Target, 
    Search, 
    AlertTriangle, 
    CheckCircle, 
    Zap,
    LayoutGrid,
    RefreshCcw,
    FileSearch,
    ListChecks
} from 'lucide-react';
import styles from './JobMatch.module.css';

export default function JobMatch() {
    const [jd, setJd] = useState('');
    const [isMatching, setIsMatching] = useState(false);
    const [result, setResult] = useState<any>(null);

    const matchJob = () => {
        if (!jd.trim()) return;
        setIsMatching(true);
        setTimeout(() => {
            setResult({
                matchScore: 78,
                matchingKeywords: ['React', 'TypeScript', 'Next.js', 'REST APIs', 'Git'],
                missingKeywords: ['Redux', 'Jest', 'A/B Testing', 'Performance Optimization'],
                suggestedEdits: [
                    "Mention Jest and Unit Testing in your 'Skills' section.",
                    "Add a bullet point about A/B testing in your 'Frontend Developer' role.",
                    "Highlight Redux or State Management experience more prominently."
                ],
                verdict: "Good Match. You are in the top 20% of applicants, but missing some key testing tools."
            });
            setIsMatching(false);
        }, 1800);
    };

    return (
        <div className={styles.container}>
            <div className={styles.inputArea}>
                <div className={styles.header}>
                    <Target size={24} color="var(--primary-blue)" />
                    <div>
                        <h3>Job Description Matcher</h3>
                        <p>Paste the job you're targeting to see how you stack up.</p>
                    </div>
                </div>

                <textarea 
                    placeholder="Paste the job description here..."
                    value={jd}
                    onChange={(e) => setJd(e.target.value)}
                />

                <button 
                    className="premium-btn" 
                    onClick={matchJob}
                    disabled={isMatching || !jd.trim()}
                >
                    {isMatching ? <><RefreshCcw size={16} className={styles.spin} /> Matching...</> : <><Search size={16} /> Run Job Match</>}
                </button>
            </div>

            {result && (
                <div className={`${styles.resultArea} animate-fade-in`}>
                    <div className={styles.statsGrid}>
                        <div className={`${styles.statCard} glass`}>
                            <span className={styles.label}>Match Score</span>
                            <span className={styles.score}>{result.matchScore}%</span>
                            <div className={styles.bar}><div style={{width: `${result.matchScore}%`}} /></div>
                        </div>
                        <div className={`${styles.statCard} glass`}>
                            <span className={styles.label}>AI Verdict</span>
                            <p className={styles.verdict}>{result.verdict}</p>
                        </div>
                    </div>

                    <div className={styles.keywordSplit}>
                        <div className={`${styles.kwCard} glass`}>
                            <h4><CheckCircle size={16} color="#10b981" /> Matching Keywords</h4>
                            <div className={styles.tagList}>
                                {result.matchingKeywords.map((k: string) => <span key={k} className={styles.matchTag}>{k}</span>)}
                            </div>
                        </div>
                        <div className={`${styles.kwCard} glass`}>
                            <h4><AlertTriangle size={16} color="#f59e0b" /> Missing Keywords</h4>
                            <div className={styles.tagList}>
                                {result.missingKeywords.map((k: string) => <span key={k} className={styles.missingTag}>{k}</span>)}
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.editsCard} glass`}>
                        <h4><Zap size={16} color="#3b82f6" /> Recommended Resume Edits</h4>
                        <ul className={styles.editList}>
                            {result.suggestedEdits.map((e: string, i: number) => (
                                <li key={i}>{e}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}
