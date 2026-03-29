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

const InterviewRoom = () => {
    const router = useRouter();
    const [role, setRole] = useState<RoleKey>('SWE');
    const [level, setLevel] = useState<string>('Senior');
    const [company, setCompany] = useState<string>('');
    const [difficulty, setDifficulty] = useState<string>('Moderate');
    const [resumeText, setResumeText] = useState<string>('');
    const [isVoiceMode, setIsVoiceMode] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isFinishing, setIsFinishing] = useState(false);
    const [isCodingMode, setIsCodingMode] = useState(false);
    const [isDesignMode, setIsDesignMode] = useState(false);
    const [isAudioOnly, setIsAudioOnly] = useState(false);
    
    // Video and Audio Stream State
    const videoRef = useRef<HTMLVideoElement>(null);
    const [streamError, setStreamError] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedRole = sessionStorage.getItem('interview_role') as RoleKey;
            if (savedRole && ROLE_PROMPTS[savedRole]) {
                setRole(savedRole);
            }
            const savedLevel = sessionStorage.getItem('interview_level');
            if (savedLevel) setLevel(savedLevel);
            
            const savedCompany = sessionStorage.getItem('interview_company');
            if (savedCompany) setCompany(savedCompany);
            
            const savedDifficulty = sessionStorage.getItem('interview_difficulty');
            if (savedDifficulty) setDifficulty(savedDifficulty);

            const savedResumeText = sessionStorage.getItem('active_resume_text');
            if (savedResumeText) {
                setResumeText(savedResumeText);
            }
        }
    }, []);

    // Setup Camera Stream
    useEffect(() => {
        async function setupCamera() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { width: 1280, height: 720 }, 
                    audio: true 
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera access error:", err);
                setStreamError("Please allow camera access for the full multimodal experience.");
            }
        }
        setupCamera();
    }, []);

    const sessionService = useMemo(() => 
        new SessionService(role, level as any, resumeText, 'Tech', 'General', company, difficulty), 
    [role, level, resumeText, company, difficulty]);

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

        // Simuluate duration and get AI response
        const updatedState = await sessionService.addUserMessage(userInput, 15);
        setSessionState(updatedState);
        setMessages(updatedState.messages);
        setIsTyping(false);
    };

    const handleFinishInterview = async () => {
        if (messages.length < 3) {
            if (!confirm("The interview is quite short. Are you sure you want to end now?")) return;
        }

        setIsFinishing(true);
        try {
            const evaluation = await sessionService.endSession();
            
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
                    difficulty: level // Pass selected level as the primary difficulty descriptor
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

    // Live Metrics derived from sessionState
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
                    {!isCodingMode ? (
                        <div className={styles.videoWrapper}>
                            {!isAudioOnly ? (
                                <video 
                                    ref={videoRef} 
                                    autoPlay 
                                    muted 
                                    playsInline 
                                    className={styles.userVideo} 
                                />
                            ) : (
                                <div className={styles.audioOnlyPlaceholder}>
                                    <Mic size={48} color="var(--primary-blue)" />
                                    <p>Audio-Only Mode Active</p>
                                    <span className={styles.bandwidthTag}>Low Bandwidth Optimized</span>
                                </div>
                            )}
                            <div className={styles.videoOverlay}>
                                {streamError && <div className={styles.streamError}>{streamError}</div>}
                                <div className={styles.overlay}>
                                    <div className={styles.liveIndicator}>LIVE</div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.editorWrapper}>
                            {!isDesignMode ? (
                                <CodingEditor 
                                    initialCode="// Write your solution here...\n\nfunction solve() {\n    console.log('Hello Engineering Student!');\n    return true;\n}"
                                    onRun={(code) => {
                                        sessionService.addUserMessage(`[Action: Ran Code] \n${code}`, 0);
                                    }}
                                />
                            ) : (
                                <div className={styles.designCanvas}>
                                    {/* System Design Whiteboard / Mermaid Editor */}
                                    <div className={styles.designHeader}>System Design Whiteboard</div>
                                    <textarea 
                                        className={styles.designInput}
                                        placeholder="Define your architecture using Mermaid syntax... (e.g. graph TD; A-->B;)"
                                        onChange={(e) => {
                                             // In a real app, this would update a Mermaid preview
                                        }}
                                    />
                                    <div className={styles.designTip}>
                                        <Lightbulb size={14} /> Tip: Use Mermaid syntax to generate real-time architecture diagrams.
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    <div className={styles.interviewerInfo}>
                        <p className={styles.roleName}>{ROLE_PROMPTS[role].title}</p>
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
                        <button
                            className={`${styles.modeToggle} ${!isCodingMode && !isDesignMode ? styles.activeMode : ''}`}
                            onClick={() => { setIsCodingMode(false); setIsDesignMode(false); }}
                            title="Chat Mode"
                        >
                            <MessageCircle size={20} />
                        </button>
                        <button
                            className={`${styles.modeToggle} ${isCodingMode && !isDesignMode ? styles.activeMode : ''}`}
                            onClick={() => { setIsCodingMode(true); setIsDesignMode(false); }}
                            title="Coding Mode"
                        >
                            <Code size={20} />
                        </button>
                        <button
                            className={`${styles.modeToggle} ${isDesignMode ? styles.activeMode : ''}`}
                            onClick={() => { setIsDesignMode(true); setIsCodingMode(false); }}
                            title="System Design Mode"
                        >
                            <FileText size={20} />
                        </button>

                        <div className={styles.divider} />
                        <button
                            className={`${styles.voiceToggle} ${isVoiceMode ? styles.activeVoice : ''}`}
                            onClick={() => setIsVoiceMode(!isVoiceMode)}
                        >
                            <Volume2 size={20} />
                        </button>

                        <div className={styles.textInputWrapper}>
                            <input
                                type="text"
                                placeholder={isListening ? "Listening..." : "Type your response..."}
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                disabled={isTyping || isFinishing}
                            />
                            {isVoiceMode && (
                                <button
                                    className={`${styles.micBtn} ${isListening ? styles.listening : ''}`}
                                    onClick={() => setIsListening(!isListening)}
                                >
                                    <Mic size={18} />
                                </button>
                            )}
                        </div>

                        <button 
                            className={`${styles.modeToggle} ${isAudioOnly ? styles.activeMode : ''}`}
                            onClick={() => setIsAudioOnly(!isAudioOnly)}
                            title={isAudioOnly ? "Switch to Video" : "Switch to Audio-Only"}
                        >
                            {isAudioOnly ? <Video size={18} /> : <Volume2 size={18} />}
                        </button>

                        <button
                            className={styles.sendBtn}
                            onClick={handleSend}
                            disabled={!userInput.trim() || isTyping || isFinishing}
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className={`${styles.sidePanel} glass`}>
                <div className={styles.panelHeader}>
                    <h3>Real-time Multimodal Metrics</h3>
                </div>

                <div className={styles.metricGrid}>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}><BarChart size={18} /></div>
                        <div className={styles.metricData}>
                            <label>Speech Pace</label>
                            <span>{currentVoice?.pace || 0} WPM</span>
                        </div>
                    </div>

                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}><Eye size={18} /></div>
                        <div className={styles.metricData}>
                            <label>Eye Contact</label>
                            <span>{currentVideo?.eyeContactScore || 0}%</span>
                        </div>
                    </div>

                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}><Activity size={18} /></div>
                        <div className={styles.metricData}>
                            <label>Tone</label>
                            <span>{currentVoice?.tone || "Analysing..."}</span>
                        </div>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statInfo}>
                        <span>Overall Confidence</span>
                        <span className={styles.statValue}>{(sessionState.score * 10).toFixed(0)}%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${sessionState.score * 10}%` }}></div>
                    </div>
                </div>

                <div className={styles.actions}>
                    <button className={styles.endBtn} onClick={handleFinishInterview} disabled={isFinishing}>
                        {isFinishing ? "Generating..." : "Finish Interview"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterviewRoom;
