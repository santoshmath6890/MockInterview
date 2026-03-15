"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './StartSession.module.css';
import { RoleKey } from '@/ai/prompts/roles';
import { Trash2, FileText, Check, UploadCloud } from 'lucide-react';

interface Resume {
    id: string;
    fileName: string;
    fileUrl: string;
    fileSize: number;
    parsedText?: string;
    isPrimary: boolean;
    createdAt?: string;
}

const StartSession = () => {
    const router = useRouter();
    const [selectedRole, setSelectedRole] = useState<RoleKey>('SWE');
<<<<<<< HEAD
    const [selectedLevel, setSelectedLevel] = useState<string>('Senior');
    const [selectedCompany, setSelectedCompany] = useState<string>('');
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Moderate');
=======
>>>>>>> origin/v0.5
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [activeResumeId, setActiveResumeId] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    // Fetch resumes on mount
    React.useEffect(() => {
        const fetchResumes = async () => {
            try {
                const res = await fetch('/api/resumes');
                if (res.ok) {
                    const data = await res.json();
                    setResumes(data);
                    const primary = data.find((r: any) => r.isPrimary);
                    if (primary) setActiveResumeId(primary.id);
                    else if (data.length > 0) setActiveResumeId(data[0].id);
                }
            } catch (e) {
                console.error("Failed to fetch resumes", e);
            } finally {
                setIsLoading(false);
            }
        };
        fetchResumes();
    }, []);

    const roles: { title: string; key: RoleKey; levels: string[]; tags: string[] }[] = [
        { title: 'Software Engineer', key: 'SWE', levels: ['Junior', 'Senior', 'Lead'], tags: ['Technical', 'Coding'] },
        { title: 'Product Manager', key: 'PM', levels: ['Associate', 'Senior', 'Director'], tags: ['Strategy', 'Execution'] },
        { title: 'UX Designer', key: 'UX', levels: ['Staff', 'Senior', 'Entry'], tags: ['User Experience', 'Prototyping'] },
    ];

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (resumes.length >= 3) {
            alert("Maximum limit of 3 resumes reached. Please delete an old one to upload a new one.");
            return;
        }

        try {
            // Mock parsing for now - in production, this would be a real parser
            const mockParsedText = `Experience from ${file.name}: Senior Developer at TechCorp...`;

            const res = await fetch('/api/resumes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fileName: file.name,
                    fileSize: file.size,
                    fileUrl: `/uploads/${file.name}`, // Mock URL
                    parsedText: mockParsedText
                })
            });

            if (res.ok) {
                const newResume = await res.json();
                setResumes(prev => [...prev, newResume]);
                if (newResume.isPrimary) setActiveResumeId(newResume.id);
                alert(`Resume "${file.name}" uploaded successfully!`);
            } else {
                const err = await res.json();
                alert(err.error || "Upload failed");
            }
        } catch (e) {
            alert("Error uploading resume");
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const res = await fetch(`/api/resumes?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                setResumes(prev => prev.filter(r => r.id !== id));
                if (activeResumeId === id) setActiveResumeId("");
            }
        } catch (e) {
            alert("Delete failed");
        }
    };

    const handleSetActive = async (id: string) => {
        try {
            const res = await fetch('/api/resumes', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            if (res.ok) {
                setActiveResumeId(id);
                // Also update local state for isPrimary bits if needed, or just re-fetch
            }
        } catch (e) {
            alert("Failed to set active");
        }
    };

    const handleLaunch = () => {
        // Persist to session storage so the room can access it
        sessionStorage.setItem('interview_role', selectedRole);
<<<<<<< HEAD
        sessionStorage.setItem('interview_level', selectedLevel);
        sessionStorage.setItem('interview_company', selectedCompany);
        sessionStorage.setItem('interview_difficulty', selectedDifficulty);
        
=======
>>>>>>> origin/v0.5
        const activeResume = resumes.find(r => r.id === activeResumeId);
        if (activeResume) {
            sessionStorage.setItem('active_resume_name', activeResume.fileName);
            if (activeResume.parsedText) {
                sessionStorage.setItem('active_resume_text', activeResume.parsedText);
            }
        }
        router.push('/interviews/room');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className="animate-fade-in">Configure Your Session</h1>
                <p className={styles.subtitle}>Choose your target role and tailor your experience.</p>
            </header>

            <section className={styles.roleGrid}>
                {roles.map((role) => (
                    <div
                        key={role.key}
                        className={`${styles.roleCard} glass animate-fade-in ${selectedRole === role.key ? styles.selected : ''}`}
                        onClick={() => setSelectedRole(role.key)}
                    >
                        <div className={styles.roleContent}>
                            <h3>{role.title}</h3>
                            <div className={styles.tags}>
                                {role.tags.map((tag, tIdx) => (
                                    <span key={tIdx} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                            <div className={styles.levels}>
                                {role.levels.map((level, lIdx) => (
<<<<<<< HEAD
                                    <button 
                                        key={lIdx} 
                                        className={`${styles.levelBtn} ${selectedLevel === level ? styles.activeLevel : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedLevel(level);
                                        }}
                                    >
                                        {level}
                                    </button>
=======
                                    <button key={lIdx} className={styles.levelBtn}>{level}</button>
>>>>>>> origin/v0.5
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </section>

<<<<<<< HEAD
            <section className={styles.advancedOptions}>
                <div className={`${styles.optionGroup} glass animate-fade-in`}>
                    <h3 className="gradient-text">Target Company (Optional)</h3>
                    <div className={styles.companyGrid}>
                        {['Google', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 'Other'].map(company => (
                            <button 
                                key={company} 
                                className={`${styles.companyBtn} ${selectedCompany === company ? styles.selectedCompany : ''}`}
                                onClick={() => setSelectedCompany(company === 'Other' ? '' : company)}
                            >
                                {company}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={`${styles.optionGroup} glass animate-fade-in`}>
                    <h3 className="gradient-text">Interview Difficulty</h3>
                    <div className={styles.difficultyTiers}>
                        {['Beginner', 'Moderate', 'Professional', 'Elite'].map(tier => (
                            <button 
                                key={tier} 
                                className={`${styles.tierBtn} ${selectedDifficulty === tier ? styles.selectedTier : ''}`}
                                onClick={() => setSelectedDifficulty(tier)}
                            >
                                {tier}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

=======
>>>>>>> origin/v0.5
            <section className={styles.resumeSection}>
                <div className={`${styles.uploadCard} glass animate-fade-in`}>
                    <div className={styles.uploadTop}>
                        <div className={styles.uploadInfo}>
                            <h3 className="gradient-text">Manage Resumes ({resumes.length}/3)</h3>
                            <p>We'll tailor your interview based on the selected resume.</p>
                        </div>

                        <label className={`${styles.uploadBtn} ${resumes.length >= 3 ? styles.uploadDisabled : ''}`}>
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleUpload}
                                disabled={resumes.length >= 3}
                                style={{ display: 'none' }}
                            />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <UploadCloud size={18} />
                                <span>Upload New</span>
                            </div>
                        </label>
                    </div>

                    {resumes.length > 0 && (
                        <div className={styles.resumeList}>
                            {resumes.map((resume) => (
                                <div
                                    key={resume.id}
                                    className={`${styles.resumeItem} ${activeResumeId === resume.id ? styles.activeResume : ''}`}
                                >
                                    <div className={styles.resumeMeta}>
                                        <div className={styles.resumeIcon}><FileText size={24} color="var(--primary-blue)" /></div>
                                        <div className={styles.resumeDetails}>
                                            <h4>{resume.fileName}</h4>
                                            <span>{(resume.fileSize / (1024 * 1024)).toFixed(1)} MB • Uploaded {resume.createdAt ? new Date(resume.createdAt).toLocaleDateString() : 'Just now'}</span>
                                        </div>
                                    </div>

                                    <div className={styles.resumeActions}>
                                        {activeResumeId === resume.id ? (
                                            <span className={styles.selectedBadge}>Active</span>
                                        ) : (
                                            <button
                                                className={styles.selectBtn}
                                                onClick={() => handleSetActive(resume.id)}
                                            >
                                                Use This
                                            </button>
                                        )}
                                        <button
                                            className={styles.deleteBtn}
                                            onClick={() => handleDelete(resume.id)}
                                            title="Delete Resume"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {resumes.length >= 3 && (
                        <p className={styles.limitTip}>Max limit reached. Delete a resume to upload a new one.</p>
                    )}
                </div>
            </section>

            <div className={`${styles.submitSection} animate-fade-in`}>
                <button className="premium-btn" onClick={handleLaunch}>
                    Launch {selectedRole} Interview Room 🎤
                </button>
            </div>
        </div>
    );
};

export default StartSession;
