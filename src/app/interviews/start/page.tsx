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
    const [selectedRole, setSelectedRole] = useState<string>('Full Stack Developer');
    const [selectedLevel, setSelectedLevel] = useState<string>('Senior');
    const [selectedCompany, setSelectedCompany] = useState<string>('');
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Moderate');
    const [selectedType, setSelectedType] = useState<string>('Mixed');
    const [selectedMode, setSelectedMode] = useState<string>('Normal');
    const [numQuestions, setNumQuestions] = useState<number>(10);
    const [skills, setSkills] = useState<string[]>([]);
    const [skillInput, setSkillInput] = useState('');
    
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [activeResumeId, setActiveResumeId] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    const interviewTypes = ['Technical', 'Behavioral', 'HR', 'Mixed'];
    const interviewModes = [
        { id: 'Normal', label: 'Normal Mode', desc: 'Standard structured interview' },
        { id: 'RapidFire', label: 'Rapid Fire ⚡', desc: 'Quick questions, focus on recall' },
        { id: 'Tomorrow', label: 'Tomorrow Interview 🔥', desc: 'High-probability questions' },
        { id: 'Targeted', label: 'Targeted Practice 🎯', desc: 'Focus on specific topic' }
    ];

    const techRoles = [
        "Frontend Developer", "Backend Developer", "Full Stack Developer", 
        "Data Scientist", "ML Engineer", "DevOps Engineer", "Mobile Developer", "QA Engineer", "Cybersecurity Analyst"
    ];
    const bizRoles = ["Product Manager", "Project Manager", "Business Analyst", "Marketing Manager", "Sales Executive", "HR Manager", "Operations Manager"];
    const designRoles = ["UI/UX Designer", "Graphic Designer", "Product Designer"];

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

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (resumes.length >= 3) {
            alert("Maximum limit of 3 resumes reached. Please delete an old one to upload a new one.");
            return;
        }

        try {
            const formData = new FormData();
            formData.append('file', file);
            
            // Mock parsing for now
            const mockParsedText = `Experience from ${file.name}: Expert in ${selectedRole}...`;

            const res = await fetch('/api/resumes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fileName: file.name,
                    fileSize: file.size,
                    fileUrl: `/uploads/${file.name}`,
                    parsedText: mockParsedText
                })
            });

            if (res.ok) {
                const newResume = await res.json();
                setResumes(prev => [...prev, newResume]);
                if (!activeResumeId) setActiveResumeId(newResume.id);
            }
        } catch (e) {
            alert("Upload failed");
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
            }
        } catch (e) {
            alert("Failed to set active");
        }
    };

    const addSkill = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && skillInput.trim()) {
            if (!skills.includes(skillInput.trim())) {
                setSkills([...skills, skillInput.trim()]);
            }
            setSkillInput('');
        }
    };

    const removeSkill = (skill: string) => {
        setSkills(skills.filter(s => s !== skill));
    };

    const handleLaunch = () => {
        let roleKey: RoleKey = 'SWE';
        const roleLower = selectedRole.toLowerCase();
        
        if (roleLower.includes('frontend')) roleKey = 'FRONTEND';
        else if (roleLower.includes('backend')) roleKey = 'BACKEND';
        else if (roleLower.includes('full stack')) roleKey = 'FULLSTACK';
        else if (roleLower.includes('data scientist')) roleKey = 'DATA_SCIENTIST';
        else if (roleLower.includes('ml engineer')) roleKey = 'ML_ENGINEER';
        else if (roleLower.includes('devops')) roleKey = 'DEVOPS';
        else if (roleLower.includes('mobile')) roleKey = 'MOBILE';
        else if (roleLower.includes('qa')) roleKey = 'QA';
        else if (roleLower.includes('cyber')) roleKey = 'CYBERSECURITY';
        else if (roleLower.includes('product manager')) roleKey = 'PRODUCT_MANAGER';
        else if (roleLower.includes('project manager')) roleKey = 'PROJECT_MANAGER';
        else if (roleLower.includes('business analyst')) roleKey = 'BUSINESS_ANALYST';
        else if (roleLower.includes('designer')) roleKey = 'UI_UX_DESIGNER';
        else if (roleLower.includes('marketing')) roleKey = 'MARKETING_MANAGER';
        else if (roleLower.includes('sales')) roleKey = 'SALES_EXECUTIVE';
        else if (roleLower.includes('hr')) roleKey = 'HR_MANAGER';
        else if (roleLower.includes('operations')) roleKey = 'OPERATIONS_MANAGER';

        sessionStorage.setItem('interview_role', roleKey);
        sessionStorage.setItem('interview_role_display', selectedRole);
        sessionStorage.setItem('interview_level', selectedLevel);
        sessionStorage.setItem('interview_company', selectedCompany);
        sessionStorage.setItem('interview_difficulty', selectedDifficulty);
        sessionStorage.setItem('interview_type', selectedType);
        sessionStorage.setItem('interview_mode', selectedMode);
        sessionStorage.setItem('num_questions', numQuestions.toString());
        sessionStorage.setItem('skills', JSON.stringify(skills));
        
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
                <h1 className="gradient-text">AI Mock Interview</h1>
                <p className={styles.subtitle}>Practice interviews tailored to your role and experience.</p>
            </header>

            <div className={`${styles.mainForm} glass`}>
                <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                        <label>Job Role</label>
                        <select 
                            value={selectedRole} 
                            onChange={(e) => setSelectedRole(e.target.value)}
                            className={styles.select}
                        >
                            <optgroup label="Technology">
                                {techRoles.map(r => <option key={r} value={r}>{r}</option>)}
                            </optgroup>
                            <optgroup label="Business">
                                {bizRoles.map(r => <option key={r} value={r}>{r}</option>)}
                            </optgroup>
                            <optgroup label="Design">
                                {designRoles.map(r => <option key={r} value={r}>{r}</option>)}
                            </optgroup>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Experience Level</label>
                        <select 
                            value={selectedLevel} 
                            onChange={(e) => setSelectedLevel(e.target.value)}
                            className={styles.select}
                        >
                            {['Fresher', 'Junior', 'Mid-Level', 'Senior'].map(l => (
                                <option key={l} value={l}>{l}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Interview Type</label>
                        <select 
                            value={selectedType} 
                            onChange={(e) => setSelectedType(e.target.value)}
                            className={styles.select}
                        >
                            {interviewTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Questions</label>
                        <select 
                            value={numQuestions} 
                            onChange={(e) => setNumQuestions(Number(e.target.value))}
                            className={styles.select}
                        >
                            {[5, 10, 15, 20].map(n => <option key={n} value={n}>{n} Questions</option>)}
                        </select>
                    </div>
                </div>

                <div className={styles.formGroup} style={{ marginTop: '20px' }}>
                    <label>Skills / Topics (Enter to add)</label>
                    <div className={styles.skillsContainer}>
                        {skills.map(skill => (
                            <span key={skill} className={styles.skillTag}>
                                {skill}
                                <button onClick={() => removeSkill(skill)}>&times;</button>
                            </span>
                        ))}
                        <input 
                            type="text" 
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onKeyDown={addSkill}
                            placeholder="e.g. React, Node.js, Python"
                            className={styles.skillInput}
                        />
                    </div>
                </div>

                <div className={styles.modeSection}>
                    <label>Interview Mode</label>
                    <div className={styles.modeGrid}>
                        {interviewModes.map(mode => (
                            <div 
                                key={mode.id}
                                className={`${styles.modeCard} ${selectedMode === mode.id ? styles.selectedMode : ''}`}
                                onClick={() => setSelectedMode(mode.id)}
                            >
                                <h4>{mode.label}</h4>
                                <p>{mode.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.formGroup} style={{ marginTop: '20px' }}>
                    <label>Target Company (Optional)</label>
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

                <div className={styles.resumeSection} style={{ marginTop: '30px' }}>
                    <div className={styles.uploadInfo}>
                        <label>Manage Resumes ({resumes.length}/3)</label>
                        <p className={styles.hint}>Tailor questions based on your projects.</p>
                    </div>
                    <div className={styles.resumeList}>
                        {resumes.map(r => (
                            <div key={r.id} className={`${styles.resumeItem} ${activeResumeId === r.id ? styles.activeResume : ''}`}>
                                <span>{r.fileName}</span>
                                <div className={styles.resActions}>
                                    <button onClick={() => handleSetActive(r.id)}>{activeResumeId === r.id ? <Check size={16}/> : 'Use'}</button>
                                    <button onClick={() => handleDelete(r.id)}><Trash2 size={16}/></button>
                                </div>
                            </div>
                        ))}
                        {resumes.length < 3 && (
                            <label className={styles.miniUpload}>
                                <input type="file" onChange={handleUpload} style={{display:'none'}} />
                                + Upload Resume
                            </label>
                        )}
                    </div>
                </div>

                <button className={styles.launchBtn} onClick={handleLaunch}>
                    Start Interview
                </button>
            </div>
        </div>
    );
};

export default StartSession;
