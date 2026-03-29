
import React, { useState } from 'react';
import { 
    MessageSquare, 
    Edit3, 
    Sparkles, 
    Plus, 
    Trash2, 
    Download, 
    Eye,
    ChevronRight,
    Loader2
} from 'lucide-react';
import styles from './ResumeBuilder.module.css';

interface ResumeData {
    header: { name: string; email: string; phone: string; linkedin: string };
    summary: string;
    experience: { company: string; role: string; period: string; bullets: string[] }[];
    education: { school: string; degree: string; year: string }[];
    skills: string[];
}

export default function ResumeBuilder() {
    const [mode, setMode] = useState<'chat' | 'editor'>('editor');
    const [resumeData, setResumeData] = useState<ResumeData>({
        header: { name: '', email: '', phone: '', linkedin: '' },
        summary: '',
        experience: [],
        education: [],
        skills: []
    });

    return (
        <div className={styles.container}>
            <div className={styles.topActions}>
                <div className={`${styles.tabs} glass`}>
                    <button 
                        className={mode === 'chat' ? styles.activeTab : ''} 
                        onClick={() => setMode('chat')}
                    >
                        <MessageSquare size={16} /> AI Chat Builder
                    </button>
                    <button 
                        className={mode === 'editor' ? styles.activeTab : ''} 
                        onClick={() => setMode('editor')}
                    >
                        <Edit3 size={16} /> Structured Editor
                    </button>
                </div>
                <div className={styles.rightActions}>
                    <button className={`${styles.actionBtn} glass`}>
                        <Download size={16} /> Export PDF
                    </button>
                </div>
            </div>

            <div className={styles.workspace}>
                <div className={styles.editorArea}>
                    {mode === 'chat' ? (
                        <AIChatBuilder setResumeData={setResumeData} />
                    ) : (
                        <StructuredEditor data={resumeData} setData={setResumeData} />
                    )}
                </div>

                <div className={`${styles.previewArea} glass`}>
                    <div className={styles.previewHeader}>
                        <span><Eye size={14} /> Live Preview</span>
                        <div className={styles.templatePicker}>
                            <select className="glass">
                                <option>Modern Professional</option>
                                <option>Minimalist ATS</option>
                                <option>Executive Slate</option>
                            </select>
                        </div>
                    </div>
                    <ResumePreview data={resumeData} />
                </div>
            </div>
        </div>
    );
}

function AIChatBuilder({ setResumeData }: any) {
    const [messages, setMessages] = useState([
        { role: 'ai', text: "Hi! I'm your AI Career Assistant. Let's build your dream resume together. What role are you targeting today?" }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, { role: 'user', text: input }]);
        setInput('');
        // AI logic would go here
    };

    return (
        <div className={`${styles.chatBox} glass`}>
            <div className={styles.messageList}>
                {messages.map((m, i) => (
                    <div key={i} className={`${styles.message} ${m.role === 'ai' ? styles.aiMsg : styles.userMsg}`}>
                        <div className={styles.avatar}>{m.role === 'ai' ? <Sparkles size={14} /> : <Edit3 size={14} />}</div>
                        <div className={styles.msgBody}>{m.text}</div>
                    </div>
                ))}
            </div>
            <div className={styles.chatInput}>
                <input 
                    placeholder="Type your experience, skills, or answer AI..." 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <button onClick={handleSend} className="premium-btn">Send</button>
            </div>
        </div>
    );
}

function StructuredEditor({ data, setData }: any) {
    const updateHeader = (field: string, val: string) => {
        setData({ ...data, header: { ...data.header, [field]: val } });
    };

    return (
        <div className={styles.editorContent}>
            <section className={`${styles.section} glass`}>
                <h3>Header Information</h3>
                <div className={styles.grid}>
                    <input placeholder="Full Name" value={data.header.name} onChange={(e) => updateHeader('name', e.target.value)} />
                    <input placeholder="Email Address" value={data.header.email} onChange={(e) => updateHeader('email', e.target.value)} />
                    <input placeholder="Phone Number" value={data.header.phone} onChange={(e) => updateHeader('phone', e.target.value)} />
                    <input placeholder="LinkedIn Profile" value={data.header.linkedin} onChange={(e) => updateHeader('linkedin', e.target.value)} />
                </div>
            </section>

            <section className={`${styles.section} glass`}>
                <div className={styles.sectionHead}>
                    <h3>Professional Summary</h3>
                    <button className={styles.aiAssist}><Sparkles size={14} /> AI Generate</button>
                </div>
                <textarea 
                    placeholder="Briefly describe your career goals and key strengths..."
                    value={data.summary}
                    onChange={(e) => setData({ ...data, summary: e.target.value })}
                />
            </section>

            <section className={`${styles.section} glass`}>
                <div className={styles.sectionHead}>
                    <h3>Work Experience</h3>
                    <button className={styles.addBtn}><Plus size={14} /> Add Experience</button>
                </div>
                <div className={styles.emptyState}>No experience added yet. Click "Add Experience" to start.</div>
            </section>

            <section className={`${styles.section} glass`}>
                <div className={styles.sectionHead}>
                    <h3>Skills</h3>
                </div>
                <input placeholder="Add a skill (e.g. React, Python, AWS)..." />
                <div className={styles.skillsList}>
                    {data.skills.map((s: string, i: number) => (
                        <span key={i} className={styles.skillTag}>{s} <Trash2 size={10} /></span>
                    ))}
                </div>
            </section>
        </div>
    );
}

function ResumePreview({ data }: { data: ResumeData }) {
    return (
        <div className={styles.previewContent}>
            <div className={styles.preHeader}>
                <h1>{data.header.name || 'Your Name'}</h1>
                <div className={styles.contactInfo}>
                    {data.header.email && <span>{data.header.email}</span>}
                    {data.header.phone && <span> | {data.header.phone}</span>}
                </div>
            </div>

            {data.summary && (
                <div className={styles.preSection}>
                    <h2>Summary</h2>
                    <p>{data.summary}</p>
                </div>
            )}

            <div className={styles.preSection}>
                <h2>Skills</h2>
                <p>{data.skills.length > 0 ? data.skills.join(', ') : 'Add skills in the editor'}</p>
            </div>

            <div className={styles.watermark}>Built with InterviewMock.ai</div>
        </div>
    );
}
