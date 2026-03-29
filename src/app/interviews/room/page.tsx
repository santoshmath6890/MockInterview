"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import styles from './InterviewRoom.module.css';
import { SessionService, type Message } from '@/application/services/SessionService';
import { ROLE_PROMPTS, type RoleKey } from '@/ai/prompts/roles';
import { 
    Mic, Send, FileText, Trash2, Check, Video, Volume2, 
    Settings, Loader2, BarChart, Eye, Activity, Code, MessageCircle, Lightbulb
} from 'lucide-react';
import CodingEditor from '@/components/Interview/CodingEditor';
import CodingInsights, { Hint } from '@/components/Interview/CodingInsights';

const InterviewRoom = () => {
    const router = useRouter();
    const [role, setRole] = useState<RoleKey>('SWE');
    const [roleDisplay, setRoleDisplay] = useState<string>('Full Stack Developer');
    const [level, setLevel] = useState<string>('Senior');
    const [company, setCompany] = useState<string>('');
    const [difficulty, setDifficulty] = useState<string>('Moderate');
    const [type, setType] = useState<string>('Mixed');
    const [mode, setMode] = useState<string>('Normal');
    const [numQuestions, setNumQuestions] = useState<number>(10);
    const [skills, setSkills] = useState<string[]>([]);
    const [resumeText, setResumeText] = useState<string>('');
    
    const [isVoiceMode, setIsVoiceMode] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isFinishing, setIsFinishing] = useState(false);
    const [isCodingMode, setIsCodingMode] = useState(false);
    const [isDesignMode, setIsDesignMode] = useState(false);
    const [isAudioOnly, setIsAudioOnly] = useState(false);
    
    // Coding Specific States
    const [codingAnalysis, setCodingAnalysis] = useState<any>(null);
    const [hints, setHints] = useState<Hint[]>([]);
    const [isInsightsOpen, setIsInsightsOpen] = useState(true);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const [streamError, setStreamError] = useState<string | null>(null);

    const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedRole = sessionStorage.getItem('interview_role') as RoleKey;
            if (savedRole && ROLE_PROMPTS[savedRole]) setRole(savedRole);
            
            const savedRoleD = sessionStorage.getItem('interview_role_display');
            if (savedRoleD) setRoleDisplay(savedRoleD);

            const savedL = sessionStorage.getItem('interview_level');
            if (savedL) setLevel(savedL);
            
            const savedC = sessionStorage.getItem('interview_company');
            if (savedC) setCompany(savedC);
            
            const savedD = sessionStorage.getItem('interview_difficulty');
            if (savedD) setDifficulty(savedD);

            const savedT = sessionStorage.getItem('interview_type');
            if (savedT) setType(savedT);

            const savedM = sessionStorage.getItem('interview_mode');
            if (savedM) setMode(savedM);

            const savedN = sessionStorage.getItem('num_questions');
            if (savedN) setNumQuestions(Number(savedN));

            const savedS = sessionStorage.getItem('skills');
            if (savedS) setSkills(JSON.parse(savedS));

            const savedR = sessionStorage.getItem('active_resume_text');
            if (savedR) setResumeText(savedR);

            // Sync with URL mode
            const urlMode = searchParams?.get('mode');
            if (urlMode === 'coding') setIsCodingMode(true);
            if (urlMode === 'design') setIsDesignMode(true);
        }
    }, [searchParams]);

    useEffect(() => {
        async function setupCamera() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { width: 1280, height: 720 }, 
                    audio: true 
                });
                if (videoRef.current) videoRef.current.srcObject = stream;
            } catch (err) {
                setStreamError("Please allow camera access.");
            }
        }
        setupCamera();
    }, []);

    const sessionService = useMemo(() => 
        new SessionService(role, level, resumeText, 'Tech', type, company, difficulty, mode, numQuestions, skills, roleDisplay), 
    [role, level, resumeText, type, company, difficulty, mode, numQuestions, skills, roleDisplay]);

    const [messages, setMessages] = useState<Message[]>([]);
    const [sessionState, setSessionState] = useState(sessionService.getState());

    useEffect(() => {
        const state = sessionService.getState();
        setSessionState(state);
        setMessages(state.messages);
    }, [sessionService]);

    const [isTyping, setIsTyping] = useState(false);
    const [userInput, setUserInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event: any) => {
                let interimTranscript = '';
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
                    else interimTranscript += event.results[i][0].transcript;
                }
                setUserInput(finalTranscript || interimTranscript);
            };
        }
    }, []);

    useEffect(() => {
        if (isListening) recognitionRef.current?.start();
        else recognitionRef.current?.stop();
    }, [isListening]);

    const speak = (text: string) => {
        if (isVoiceMode && typeof window !== 'undefined') {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        const lastMessage = messages[messages.length - 1];
        if (lastMessage?.role === 'ai' && !isTyping) speak(lastMessage.content);
    }, [messages, isTyping, isVoiceMode]);

    const handleSend = async () => {
        if (!userInput.trim() || isTyping) return;

        const optimisticMessage: Message = { 
            role: 'user', 
            content: userInput, 
            timestamp: new Date().toISOString() 
        };
        setMessages(prev => [...prev, optimisticMessage]);
        setUserInput("");
        setIsTyping(true);
        setIsListening(false);

        const updatedState = await sessionService.addUserMessage(userInput, 15, null, isCodingMode, isDesignMode);
        setSessionState(updatedState);
        setMessages(updatedState.messages);
        setIsTyping(false);
    };

    const handleCodeReview = async (code: string) => {
        try {
            const res = await fetch('/api/interview/analysis', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, role, level })
            });
            if (res.ok) {
                const data = await res.json();
                setCodingAnalysis(data.analysis);
            }
        } catch (e) {
            console.error("Analysis failed", e);
        }
    };

    const handleGetHint = async (hintLevel: number) => {
        try {
            const res = await fetch('/api/interview/hint', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    level: hintLevel, 
                    role, 
                    currentProblem: messages[messages.length-1].content,
                    code: "" // Could send current code if needed
                })
            });
            if (res.ok) {
                const data = await res.json();
                setHints(prev => [...prev.filter(h => h.level !== hintLevel), { level: hintLevel, title: `Hint ${hintLevel}`, content: data.hint }]);
            }
        } catch (e) {
             console.error("Hint failed", e);
        }
    };

    const handleFinishInterview = async () => {
        if (messages.length < 3) {
            if (!confirm("The interview is quite short. Are you sure you want to end now?")) return;
        }

        setIsFinishing(true);
        try {
            const res = await fetch('/api/evaluation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages,
                    voiceMetrics: sessionState.voiceMetrics,
                    videoMetrics: sessionState.videoMetrics,
                    role,
                    industry: 'Tech',
                    type: 'General',
                    company,
                    difficulty: level
                })
            });

            if (res.ok) {
                const data = await res.json();
                router.push(`/interviews/report/${data.id}`);
            } else {
                alert("Failed to generate report.");
                setIsFinishing(false);
            }
        } catch (e) {
            console.error(e);
            alert("An error occurred during evaluation.");
            setIsFinishing(false);
        }
    };

    const currentVoice = sessionState.voiceMetrics[sessionState.voiceMetrics.length - 1];
    const currentVideo = sessionState.videoMetrics[sessionState.videoMetrics.length - 1];

    return (
        <div className={styles.container}>
            {isFinishing && (
                <div className={styles.finishingOverlay}>
                    <div className={styles.finishingCard}>
                        <Loader2 className={styles.spinner} size={48} />
                        <h2 className="gradient-text">Generating AI Report</h2>
                        <p>Analyzing speech patterns, posture, and technical depth...</p>
                    </div>
                </div>
            )}

            <div className={styles.mainInterface}>
                <div className={`${styles.aiAvatarSection} glass ${isCodingMode ? styles.codingLayout : ''}`}>
                    <div className={styles.videoWrapper}>
                        {!isAudioOnly ? (
                            <video ref={videoRef} autoPlay muted playsInline className={styles.userVideo} />
                        ) : (
                            <div className={styles.audioOnlyPlaceholder}>
                                <Mic size={48} color="var(--primary-blue)" />
                                <p>Audio-Only Mode Active</p>
                            </div>
                        )}
                        <div className={styles.videoOverlay}>
                            {streamError && <div className={styles.streamError}>{streamError}</div>}
                            <div className={styles.overlay}><div className={styles.liveIndicator}>LIVE</div></div>
                        </div>
                    </div>
                    <div className={styles.interviewerInfo}>
                        <p className={styles.roleName}>{ROLE_PROMPTS[role]?.title || "Interviewer"}</p>
                        <span className={styles.statusLabel}>
                            {isTyping ? "Interviewer is thinking..." : "Interviewer is listening"}
                        </span>
                    </div>
                </div>

                <div className={`${styles.transcriptSection} glass`}>
                    <div className={styles.scrollArea} ref={scrollRef}>
                        {messages.map((m, i) => (
                            <div key={i} className={`${styles.message} ${m.role === 'ai' ? styles.aiMsg : styles.userMsg} animate-fade-in`}>
                                <div className={styles.msgHeader}>
                                    <span className={styles.roleLabel}>{m.role === 'ai' ? 'INTERVIEWER' : 'YOU'}</span>
                                    {m.metrics && (
                                        <div className={styles.miniMetrics}>
                                            <span title="Speech Pace">{m.metrics.voice?.pace} WPM</span>
                                            <span title="Eye Contact">{m.metrics.video?.eyeContactScore}% Eye Contact</span>
                                        </div>
                                    )}
                                </div>
                                <p>{m.content}</p>
                            </div>
                        ))}
                        {isTyping && (
                            <div className={`${styles.message} ${styles.aiMsg} ${styles.typing}`}>
                                <div className={styles.dot}></div><div className={styles.dot}></div><div className={styles.dot}></div>
                            </div>
                        )}
                    </div>

                    <div className={styles.inputArea}>
                        <button className={`${styles.voiceToggle} ${isVoiceMode ? styles.activeVoice : ''}`} onClick={() => setIsVoiceMode(!isVoiceMode)}><Volume2 size={20} /></button>
                        <button className={`${styles.voiceToggle} ${isVoiceMode ? styles.activeVoice : ''}`} onClick={() => setIsVoiceMode(!isVoiceMode)}><Volume2 size={20} /></button>
                        <div className={styles.textInputWrapper}>
                            <input type="text" placeholder={isListening ? "Listening..." : "Type your response..."} value={userInput} onChange={(e) => setUserInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} disabled={isTyping || isFinishing} />
                            {isVoiceMode && <button className={`${styles.micBtn} ${isListening ? styles.listening : ''}`} onClick={() => setIsListening(!isListening)}><Mic size={18} /></button>}
                        </div>
                        <button className={`${styles.modeToggle} ${isAudioOnly ? styles.activeMode : ''}`} onClick={() => setIsAudioOnly(!isAudioOnly)}>{isAudioOnly ? <Video size={18} /> : <Volume2 size={18} />}</button>
                        <button className={styles.sendBtn} onClick={handleSend} disabled={!userInput.trim() || isTyping || isFinishing}><Send size={20} /></button>
                    </div>
                </div>
            </div>

            <div className={`${styles.sidePanel} glass`}>
                <div className={styles.panelHeader}><h3>Real-time Multimodal Metrics</h3></div>
                <div className={styles.metricGrid}>
                    <div className={styles.metricCard}><div className={styles.metricIcon}><BarChart size={18} /></div><div className={styles.metricData}><label>Speech Pace</label><span>{currentVoice?.pace || 0} WPM</span></div></div>
                    <div className={styles.metricCard}><div className={styles.metricIcon}><Eye size={18} /></div><div className={styles.metricData}><label>Eye Contact</label><span>{currentVideo?.eyeContactScore || 0}%</span></div></div>
                    <div className={styles.metricCard}><div className={styles.metricIcon}><Activity size={18} /></div><div className={styles.metricData}><label>Tone</label><span>{currentVoice?.tone || "Analysing..."}</span></div></div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statInfo}><span>Overall Confidence</span><span className={styles.statValue}>{(sessionState.score * 10).toFixed(0)}%</span></div>
                    <div className={styles.progressBar}><div className={styles.progressFill} style={{ width: `${sessionState.score * 10}%` }}></div></div>
                </div>
                <div className={styles.actions}>
                    <button className={styles.endBtn} onClick={handleFinishInterview} disabled={isFinishing}>{isFinishing ? "Generating..." : "Finish Interview"}</button>
                </div>
            </div>
        </div>
    );
};

export default InterviewRoom;
