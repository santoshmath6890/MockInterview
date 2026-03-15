"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import styles from './InterviewRoom.module.css';
import { SessionService, type Message } from '@/application/services/SessionService';
import { ROLE_PROMPTS, type RoleKey } from '@/ai/prompts/roles';
<<<<<<< HEAD
import { 
    Mic, Send, FileText, Trash2, Check, Video, Volume2, 
    Settings, Loader2, BarChart, Eye, Activity 
} from 'lucide-react';
=======
import { Mic, Send, FileText, Trash2, Check, Video, Volume2, Settings, Loader2 } from 'lucide-react';
>>>>>>> origin/v0.5

const InterviewRoom = () => {
    const router = useRouter();
    const [role, setRole] = useState<RoleKey>('SWE');
<<<<<<< HEAD
    const [level, setLevel] = useState<string>('Senior');
    const [company, setCompany] = useState<string>('');
    const [difficulty, setDifficulty] = useState<string>('Moderate');
=======
>>>>>>> origin/v0.5
    const [resumeText, setResumeText] = useState<string>('');
    const [isVoiceMode, setIsVoiceMode] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isFinishing, setIsFinishing] = useState(false);
<<<<<<< HEAD
    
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

=======

    useEffect(() => {
        // Read selected role and resume from session storage
        if (typeof window !== 'undefined') {
            const savedRole = sessionStorage.getItem('interview_role') as RoleKey;
            if (savedRole && (savedRole === 'SWE' || savedRole === 'PM' || savedRole === 'UX')) {
                setRole(savedRole);
            }
>>>>>>> origin/v0.5
            const savedResumeText = sessionStorage.getItem('active_resume_text');
            if (savedResumeText) {
                setResumeText(savedResumeText);
            }
        }
    }, []);

<<<<<<< HEAD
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
=======
    const sessionService = useMemo(() => new SessionService(role, 'Senior', resumeText), [role, resumeText]);

    const [messages, setMessages] = useState<Message[]>([]);

    // Update messages when sessionService changes (when role is loaded)
    useEffect(() => {
        setMessages(sessionService.getState().messages);
    }, [sessionService]);
    const [isTyping, setIsTyping] = useState(false);
    const [userInput, setUserInput] = useState("");
    const [currentScore, setCurrentScore] = useState(8.5); // Initial score mockup
    const scrollRef = useRef<HTMLDivElement>(null);

    // Web Speech API references
>>>>>>> origin/v0.5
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
<<<<<<< HEAD
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
                    else interimTranscript += event.results[i][0].transcript;
=======

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
>>>>>>> origin/v0.5
                }
                setUserInput(finalTranscript || interimTranscript);
            };
        }
    }, []);

    useEffect(() => {
<<<<<<< HEAD
        if (isListening) recognitionRef.current?.start();
        else recognitionRef.current?.stop();
=======
        if (isListening) {
            recognitionRef.current?.start();
        } else {
            recognitionRef.current?.stop();
        }
>>>>>>> origin/v0.5
    }, [isListening]);

    const speak = (text: string) => {
        if (isVoiceMode && typeof window !== 'undefined') {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
<<<<<<< HEAD
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        const lastMessage = messages[messages.length - 1];
        if (lastMessage?.role === 'ai' && !isTyping) speak(lastMessage.content);
=======
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }

        // Auto-speak the last AI message if in voice mode
        const lastMessage = messages[messages.length - 1];
        if (lastMessage?.role === 'ai' && !isTyping) {
            speak(lastMessage.content);
        }
>>>>>>> origin/v0.5
    }, [messages, isTyping, isVoiceMode]);

    const handleSend = async () => {
        if (!userInput.trim() || isTyping) return;

<<<<<<< HEAD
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
=======
        // Optimistic update of UI
        const newMessage: Message = { role: 'user', content: userInput, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, newMessage]);
        setUserInput("");
        setIsTyping(true);
        setIsListening(false); // Stop listening after sending

        // Call service to get AI response
        const updatedState = await sessionService.addUserMessage(userInput);
>>>>>>> origin/v0.5
        setMessages(updatedState.messages);
        setIsTyping(false);
    };

    const handleFinishInterview = async () => {
        if (messages.length < 3) {
            if (!confirm("The interview is quite short. Are you sure you want to end now?")) return;
        }

        setIsFinishing(true);
        try {
<<<<<<< HEAD
            const evaluation = await sessionService.endSession();
            
=======
>>>>>>> origin/v0.5
            const res = await fetch('/api/evaluation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages,
<<<<<<< HEAD
                    voiceMetrics: sessionState.voiceMetrics,
                    videoMetrics: sessionState.videoMetrics,
                    role,
                    industry: 'Tech',
                    type: 'General',
                    company,
                    difficulty: level // Pass selected level as the primary difficulty descriptor
=======
                    role,
                    difficulty: 'Senior'
>>>>>>> origin/v0.5
                })
            });

            if (res.ok) {
                const data = await res.json();
                router.push(`/interviews/report/${data.id}`);
            } else {
<<<<<<< HEAD
                alert("Failed to generate report.");
=======
                alert("Failed to generate report. Please try again.");
>>>>>>> origin/v0.5
                setIsFinishing(false);
            }
        } catch (e) {
            console.error(e);
<<<<<<< HEAD
            alert("An error occurred during evaluation.");
=======
            alert("An error occurred while evaluating.");
>>>>>>> origin/v0.5
            setIsFinishing(false);
        }
    };

<<<<<<< HEAD
    // Live Metrics derived from sessionState
    const currentVoice = sessionState.voiceMetrics[sessionState.voiceMetrics.length - 1];
    const currentVideo = sessionState.videoMetrics[sessionState.videoMetrics.length - 1];

=======
>>>>>>> origin/v0.5
    return (
        <div className={styles.container}>
            {isFinishing && (
                <div className={styles.finishingOverlay}>
                    <div className={styles.finishingCard}>
                        <Loader2 className={styles.spinner} size={48} />
<<<<<<< HEAD
                        <h2 className="gradient-text">Generating AI Report</h2>
                        <p>Analyzing speech patterns, posture, and technical depth...</p>
=======
                        <h2 className="gradient-text">Analyzing Performance</h2>
                        <p>Our AI is evaluating your responses using the STAR method...</p>
>>>>>>> origin/v0.5
                    </div>
                </div>
            )}

            <div className={styles.mainInterface}>
                <div className={`${styles.aiAvatarSection} glass`}>
<<<<<<< HEAD
                    <div className={styles.videoContainer}>
                        <video 
                            ref={videoRef} 
                            autoPlay 
                            muted 
                            playsInline 
                            className={styles.cameraFeed}
                        />
                        {streamError && <div className={styles.streamError}>{streamError}</div>}
                        <div className={styles.overlay}>
                            <div className={styles.liveIndicator}>LIVE</div>
                        </div>
                    </div>
                    <div className={styles.interviewerInfo}>
                        <p className={styles.roleName}>{ROLE_PROMPTS[role].title}</p>
                        <span className={styles.statusLabel}>
                            {isTyping ? "Interviewer is thinking..." : "Interviewer is listening"}
                        </span>
=======
                    <div className={styles.avatarPlaceholder}>
                        <div className={styles.waveform}>
                            {/* Dynamic waveform based on isTyping */}
                            <div className={`${styles.bar} ${isTyping ? styles.activeWave : ''}`}></div>
                            <div className={`${styles.bar} ${isTyping ? styles.activeWave : ''}`}></div>
                            <div className={`${styles.bar} ${isTyping ? styles.activeWave : ''}`}></div>
                            <div className={`${styles.bar} ${isTyping ? styles.activeWave : ''}`}></div>
                        </div>
                        <p className={styles.roleName}>{ROLE_PROMPTS[role].title}</p>
                        <span className={styles.statusLabel}>{isTyping ? "AI is processing..." : "Ready to listen"}</span>
>>>>>>> origin/v0.5
                    </div>
                </div>

                <div className={`${styles.transcriptSection} glass`}>
                    <div className={styles.scrollArea} ref={scrollRef}>
                        {messages.map((m, i) => (
                            <div key={i} className={`${styles.message} ${m.role === 'ai' ? styles.aiMsg : styles.userMsg} animate-fade-in`}>
<<<<<<< HEAD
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
=======
                                <span className={styles.roleLabel}>{m.role === 'ai' ? 'INTERVIEWER' : 'YOU'}</span>
                                <p>{m.content}</p>
                                <span className={styles.timeTag}>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
>>>>>>> origin/v0.5
                            </div>
                        ))}
                        {isTyping && (
                            <div className={`${styles.message} ${styles.aiMsg} ${styles.typing}`}>
<<<<<<< HEAD
                                <div className={styles.dot}></div><div className={styles.dot}></div><div className={styles.dot}></div>
=======
                                <div className={styles.dot}></div>
                                <div className={styles.dot}></div>
                                <div className={styles.dot}></div>
>>>>>>> origin/v0.5
                            </div>
                        )}
                    </div>

                    <div className={styles.inputArea}>
                        <button
                            className={`${styles.voiceToggle} ${isVoiceMode ? styles.activeVoice : ''}`}
                            onClick={() => setIsVoiceMode(!isVoiceMode)}
<<<<<<< HEAD
=======
                            title="Toggle Voice Mode"
>>>>>>> origin/v0.5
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
<<<<<<< HEAD
=======
                                    disabled={isFinishing}
>>>>>>> origin/v0.5
                                >
                                    <Mic size={18} />
                                </button>
                            )}
                        </div>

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
<<<<<<< HEAD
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
=======
                    <h3>Live Insights</h3>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statInfo}>
                        <span>Real-time Readiness</span>
                        <span className={styles.statValue}>{(currentScore * 10).toFixed(0)}%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${currentScore * 10}%` }}></div>
>>>>>>> origin/v0.5
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statInfo}>
<<<<<<< HEAD
                        <span>Overall Confidence</span>
                        <span className={styles.statValue}>{(sessionState.score * 10).toFixed(0)}%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${sessionState.score * 10}%` }}></div>
=======
                        <span>Sentiment</span>
                        <span className={styles.statValue}>Positive</span>
                    </div>
                    <p className={styles.statTip}>Your confidence level is looking great!</p>
                </div>

                <div className={styles.evaluationSkills}>
                    <h4>Checking Skills:</h4>
                    <div className={styles.skillTags}>
                        {ROLE_PROMPTS[role].categories.map((cat, i) => (
                            <span key={i} className={styles.tag}>{cat}</span>
                        ))}
>>>>>>> origin/v0.5
                    </div>
                </div>

                <div className={styles.actions}>
<<<<<<< HEAD
                    <button className={styles.endBtn} onClick={handleFinishInterview} disabled={isFinishing}>
                        {isFinishing ? "Generating..." : "Finish Interview"}
=======
                    <button
                        className={styles.endBtn}
                        onClick={handleFinishInterview}
                        disabled={isFinishing}
                    >
                        {isFinishing ? "Analysing..." : "End Interview"}
>>>>>>> origin/v0.5
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterviewRoom;
