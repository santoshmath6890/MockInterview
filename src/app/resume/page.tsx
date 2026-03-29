"use client";

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, FileText, CheckCircle, AlertTriangle, Loader2, Mic } from 'lucide-react';
import styles from './Resume.module.css';

interface ResumeAnalysis {
    atsScore: number;
    roleFit: number;
    summary: string;
    strengths: string[];
    gaps: string[];
    suggestions: string[];
    keywordsFound: string[];
    keywordsMissing: string[];
}

// ─── helpers ──────────────────────────────────────────────────────────────────
const ROLE_OPTIONS = [
    'Frontend Engineer', 'Backend Engineer', 'Fullstack Engineer', 
    'Mobile Developer (iOS/Android)', 'DevOps/SRE', 'Data Engineer', 
    'Embedded Systems', 'Cybersecurity Engineer'
];

/** Extract plain text from a file using FileReader (works for .txt / .csv).
 *  For .pdf we fall back to reading as binary and extracting visible text. */
async function extractText(file: File): Promise<string> {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const raw = e.target?.result as string;
            // Strip non-printable characters common in PDFs/DOCXs while keeping newlines
            const cleaned = raw
                .replace(/[^\x20-\x7E\n\r\t]/g, ' ')
                .replace(/\s{4,}/g, ' ')
                .trim();
            resolve(cleaned.length > 50 ? cleaned : raw);
        };
        // Read as text – works perfectly for .txt; gives partial content for PDF
        reader.readAsText(file, 'utf-8');
    });
}

// ─── component ────────────────────────────────────────────────────────────────
export default function ResumePage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [extractedText, setExtractedText] = useState('');
    const [targetRole, setTargetRole] = useState(ROLE_OPTIONS[0]);
    const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
    const [isExtracting, setIsExtracting] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState('');

    const handleFileDrop = useCallback(async (f: File) => {
        setFile(f);
        setAnalysis(null);
        setError('');
        setIsExtracting(true);
        try {
            const text = await extractText(f);
            setExtractedText(text);
        } catch {
            setError('Could not read file. Please try a .txt or .pdf format.');
        } finally {
            setIsExtracting(false);
        }
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) handleFileDrop(f);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const f = e.dataTransfer.files[0];
        if (f) handleFileDrop(f);
    };

    const handleAnalyze = async () => {
        if (!extractedText) return;
        setIsAnalyzing(true);
        setError('');
        try {
            const res = await fetch('/api/resume-analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resumeText: extractedText, targetRole }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            setAnalysis(data.analysis);
            // Store resume text globally so Interview Room can use it
            sessionStorage.setItem('active_resume_text', extractedText);
            sessionStorage.setItem('active_resume_name', file?.name || 'Resume');
            sessionStorage.setItem('interview_role', roleKeyMap[targetRole] || 'SWE');
        } catch (err: any) {
            setError(err.message || 'Analysis failed. Please try again.');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const roleKeyMap: Record<string, string> = {
        'Frontend Engineer': 'SWE',
        'Backend Engineer': 'SWE',
        'Fullstack Engineer': 'SWE',
        'Mobile Developer (iOS/Android)': 'SWE',
        'DevOps/SRE': 'SWE',
        'Data Engineer': 'SWE',
        'Embedded Systems': 'SWE',
        'Cybersecurity Engineer': 'SWE',
    };

    const scoreColor = (s: number) => s >= 80 ? '#4caf50' : s >= 60 ? 'var(--primary-orange)' : '#ff5252';

    const handleStartInterview = () => {
        // Already stored in sessionStorage above
        router.push('/interviews/room');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}><ArrowLeft size={18} /> Back to Hub</Link>
                <h1 className="gradient-text">Resume Analyzer</h1>
                <p className={styles.subtitle}>Upload your resume — AI will score ATS compatibility and tailor your interview.</p>
            </header>

            {/* Role Selector */}
            <div className={styles.roleRow}>
                <label>Target Role:</label>
                <div className={styles.roleChips}>
                    {ROLE_OPTIONS.map(r => (
                        <button
                            key={r}
                            className={`${styles.roleChip} ${targetRole === r ? styles.activeChip : ''}`}
                            onClick={() => setTargetRole(r)}
                        >{r}</button>
                    ))}
                </div>
            </div>

            {/* Upload Zone */}
            <div
                className={`${styles.uploadZone} glass animate-fade-in ${file ? styles.hasFile : ''}`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                <input ref={fileInputRef} type="file" accept=".pdf,.txt,.doc,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
                {isExtracting ? (
                    <><Loader2 size={36} className={styles.spin} color="var(--primary-blue)" /><p>Reading file...</p></>
                ) : file ? (
                    <>
                        <FileText size={36} color="var(--primary-blue)" />
                        <p className={styles.fileName}>{file.name}</p>
                        <p className={styles.fileSize}>{(file.size / 1024).toFixed(1)} KB • {extractedText.split(/\s+/).length} words extracted</p>
                        <p className={styles.changeFile}>Click to change file</p>
                    </>
                ) : (
                    <>
                        <Upload size={40} color="var(--primary-blue)" style={{ opacity: 0.7 }} />
                        <p className={styles.uploadText}>Drag & drop or click to upload your resume</p>
                        <p className={styles.uploadHint}>PDF · TXT · DOCX</p>
                    </>
                )}
            </div>

            {/* Preview extracted text */}
            {extractedText && !analysis && (
                <div className={`${styles.textPreview} glass`}>
                    <label>Extracted Text Preview</label>
                    <p>{extractedText.slice(0, 400)}{extractedText.length > 400 ? '...' : ''}</p>
                </div>
            )}

            {error && <div className={styles.errorMsg}>{error}</div>}

            {/* Analyze Button */}
            {file && extractedText && !isAnalyzing && !analysis && (
                <div className={styles.analyzeRow}>
                    <button className="premium-btn" onClick={handleAnalyze}>
                        Analyse Resume with AI ✨
                    </button>
                </div>
            )}

            {isAnalyzing && (
                <div className={styles.loadingState}>
                    <Loader2 size={32} className={styles.spin} color="var(--primary-blue)" />
                    <div>
                        <p>AI is analysing your resume for <strong>{targetRole}</strong>...</p>
                        <p className={styles.loadingSub}>Checking ATS compatibility, keywords, and strengths</p>
                    </div>
                </div>
            )}

            {/* Results */}
            {analysis && (
                <div className={styles.results}>
                    {/* Score Hero */}
                    <div className={`${styles.scoreHero} glass animate-fade-in`}>
                        <div className={styles.scoreLeft}>
                            <div className={styles.scoreBadge} style={{ borderColor: scoreColor(analysis.atsScore), color: scoreColor(analysis.atsScore) }}>
                                {analysis.atsScore}%
                            </div>
                            <div>
                                <h3>ATS Score</h3>
                                <p className={styles.scoreSub}>Applicant Tracking System</p>
                            </div>
                        </div>
                        <div className={styles.scoreLeft}>
                            <div className={styles.scoreBadge} style={{ borderColor: scoreColor(analysis.roleFit), color: scoreColor(analysis.roleFit), fontSize: '28px' }}>
                                {analysis.roleFit}%
                            </div>
                            <div>
                                <h3>Role Fit</h3>
                                <p className={styles.scoreSub}>For {targetRole}</p>
                            </div>
                        </div>
                        <p className={styles.analysisSummary}>{analysis.summary}</p>
                    </div>

                    <div className={styles.grid}>
                        {/* Strengths */}
                        <div className={`${styles.card} glass`}>
                            <h3><CheckCircle size={18} color="#4caf50" /> Strengths</h3>
                            <ul>{analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                        </div>
                        {/* Gaps */}
                        <div className={`${styles.card} glass`}>
                            <h3><AlertTriangle size={18} color="var(--primary-orange)" /> Gaps Found</h3>
                            <ul>{analysis.gaps.map((g, i) => <li key={i}>{g}</li>)}</ul>
                        </div>
                    </div>

                    {/* Keywords */}
                    <div className={`${styles.card} ${styles.fullCard} glass`}>
                        <h3>Keyword Analysis</h3>
                        <div className={styles.keywordSection}>
                            <div>
                                <label className={styles.kwLabel} style={{ color: '#4caf50' }}>✓ Detected in Your Resume</label>
                                <div className={styles.kwRow}>
                                    {analysis.keywordsFound.map((k, i) => (
                                        <span key={i} className={`${styles.kwChip} ${styles.kwFound}`}>{k}</span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className={styles.kwLabel} style={{ color: '#ff5252' }}>✗ Missing — Add to Stand Out</label>
                                <div className={styles.kwRow}>
                                    {analysis.keywordsMissing.map((k, i) => (
                                        <span key={i} className={`${styles.kwChip} ${styles.kwMissing}`}>{k}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Suggestions */}
                    <div className={`${styles.card} ${styles.fullCard} glass`}>
                        <div className={styles.cardHeaderWithAction}>
                            <h3>AI Suggestions & Tailoring</h3>
                            <button 
                                className={styles.tailorBtn}
                                onClick={() => {
                                    alert("Generating tailored bullet points for your experience... This will analyze your projects and suggest technical phrasing.");
                                    // In a real app, this would call a 'tailor' API
                                }}
                            >
                                ✨ One-Click Tailor
                            </button>
                        </div>
                        <ol className={styles.suggestionList}>
                            {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                        </ol>
                    </div>

                    {/* CTA */}
                    <div className={`${styles.ctaCard} glass`}>
                        <div className={styles.ctaLeft}>
                            <Mic size={32} color="var(--primary-blue)" />
                            <div>
                                <h3>Start AI Interview with this Resume</h3>
                                <p>The AI interviewer will ask questions based on your actual {file?.name} content and measure your communication in real-time.</p>
                            </div>
                        </div>
                        <button className="premium-btn" onClick={handleStartInterview}>
                            Start Interview 🎤
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
