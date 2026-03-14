"use client";

import React, { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, FileText, Loader2, CheckCircle, AlertTriangle, Mic } from 'lucide-react';
import styles from './ResumeWidget.module.css';

interface ResumeAnalysis {
    atsScore: number;
    roleFit: number;
    summary: string;
    strengths: string[];
    gaps: string[];
    keywordsFound: string[];
    keywordsMissing: string[];
    suggestions: string[];
}

const ROLES = ['Software Engineer', 'Product Manager', 'Data Scientist', 'UX Designer', 'DevOps Engineer'];

async function extractText(file: File): Promise<string> {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const raw = e.target?.result as string;
            const cleaned = raw.replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s{4,}/g, ' ').trim();
            resolve(cleaned.length > 50 ? cleaned : raw);
        };
        reader.readAsText(file, 'utf-8');
    });
}

export default function ResumeWidget() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [extractedText, setExtractedText] = useState('');
    const [targetRole, setTargetRole] = useState(ROLES[0]);
    const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
    const [isExtracting, setIsExtracting] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState('');

    const handleFile = useCallback(async (f: File) => {
        setFile(f);
        setAnalysis(null);
        setError('');
        setIsExtracting(true);
        try {
            const text = await extractText(f);
            setExtractedText(text);
        } catch {
            setError('Could not read file. Try a .txt or .pdf.');
        } finally {
            setIsExtracting(false);
        }
    }, []);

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
            sessionStorage.setItem('active_resume_text', extractedText);
            sessionStorage.setItem('active_resume_name', file?.name || 'Resume');
            sessionStorage.setItem('interview_role', roleMap[targetRole] || 'SWE');
        } catch (err: any) {
            setError(err.message || 'Analysis failed.');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const roleMap: Record<string, string> = {
        'Software Engineer': 'SWE', 'Product Manager': 'PM',
        'UX Designer': 'UX', 'Data Scientist': 'SWE', 'DevOps Engineer': 'SWE',
    };

    const scoreColor = (s: number) => s >= 80 ? '#4caf50' : s >= 60 ? 'var(--primary-orange)' : '#ff5252';

    return (
        <div className={styles.widget}>
            <div className={styles.widgetHeader}>
                <h3>📄 Resume Analyzer</h3>
                <div className={styles.roleChips}>
                    {ROLES.map(r => (
                        <button key={r} className={`${styles.chip} ${targetRole === r ? styles.activeChip : ''}`} onClick={() => setTargetRole(r)}>
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            {!analysis ? (
                <>
                    {/* Upload */}
                    <div
                        className={`${styles.dropZone} ${file ? styles.hasFile : ''}`}
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
                    >
                        <input ref={fileInputRef} type="file" accept=".pdf,.txt,.docx" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} style={{ display: 'none' }} />
                        {isExtracting ? (
                            <><Loader2 size={24} className={styles.spin} color="var(--primary-blue)" /><span>Reading...</span></>
                        ) : file ? (
                            <><FileText size={24} color="var(--primary-blue)" /><span className={styles.fileName}>{file.name}</span><span className={styles.wordCount}>{extractedText.split(/\s+/).length} words • click to change</span></>
                        ) : (
                            <><Upload size={24} color="var(--primary-blue)" style={{ opacity: 0.6 }} /><span>Drag & drop or click to upload resume</span><span className={styles.hint}>PDF · TXT · DOCX</span></>
                        )}
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    {file && extractedText && !isAnalyzing && (
                        <button className={`premium-btn ${styles.analyzeBtn}`} onClick={handleAnalyze}>
                            Analyse with AI ✨
                        </button>
                    )}

                    {isAnalyzing && (
                        <div className={styles.loading}>
                            <Loader2 size={24} className={styles.spin} color="var(--primary-blue)" />
                            <span>AI is analysing your resume for <strong>{targetRole}</strong>...</span>
                        </div>
                    )}
                </>
            ) : (
                <div className={styles.results}>
                    {/* Score Row */}
                    <div className={styles.scores}>
                        <div className={styles.scoreItem}>
                            <div className={styles.scoreCircle} style={{ borderColor: scoreColor(analysis.atsScore), color: scoreColor(analysis.atsScore) }}>
                                {analysis.atsScore}%
                            </div>
                            <span>ATS Score</span>
                        </div>
                        <div className={styles.scoreItem}>
                            <div className={styles.scoreCircle} style={{ borderColor: scoreColor(analysis.roleFit), color: scoreColor(analysis.roleFit) }}>
                                {analysis.roleFit}%
                            </div>
                            <span>Role Fit</span>
                        </div>
                        <p className={styles.summary}>{analysis.summary}</p>
                    </div>

                    {/* Strengths & Gaps */}
                    <div className={styles.swot}>
                        <div className={styles.swotCol}>
                            <label style={{ color: '#4caf50' }}><CheckCircle size={13} /> Strengths</label>
                            <ul>{analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                        </div>
                        <div className={styles.swotCol}>
                            <label style={{ color: 'var(--primary-orange)' }}><AlertTriangle size={13} /> Gaps</label>
                            <ul>{analysis.gaps.map((g, i) => <li key={i}>{g}</li>)}</ul>
                        </div>
                    </div>

                    {/* Keywords */}
                    <div className={styles.keywords}>
                        <div>
                            <span className={styles.kwTitle} style={{ color: '#4caf50' }}>✓ Found</span>
                            {analysis.keywordsFound.map((k, i) => <span key={i} className={`${styles.kw} ${styles.kwFound}`}>{k}</span>)}
                        </div>
                        <div style={{ marginTop: '8px' }}>
                            <span className={styles.kwTitle} style={{ color: '#ff5252' }}>✗ Missing</span>
                            {analysis.keywordsMissing.map((k, i) => <span key={i} className={`${styles.kw} ${styles.kwMiss}`}>{k}</span>)}
                        </div>
                    </div>

                    {/* CTA */}
                    <div className={styles.ctaRow}>
                        <button className="premium-btn" onClick={() => router.push('/interviews/room')} style={{ fontSize: '13px', padding: '10px 20px' }}>
                            <Mic size={14} /> Start Interview with this Resume
                        </button>
                        <button className={styles.resetBtn} onClick={() => { setFile(null); setAnalysis(null); setExtractedText(''); }}>
                            Upload New
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
