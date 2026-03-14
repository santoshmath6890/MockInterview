"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import styles from './InterviewRoom.module.css';
import { SessionService, type Message } from '@/application/services/SessionService';
import { ROLE_PROMPTS, type RoleKey } from '@/ai/prompts/roles';
import { Mic, Send, FileText, Trash2, Check, Video, Volume2, Settings, Loader2 } from 'lucide-react';

const InterviewRoom = () => {
    const router = useRouter();
    const [role, setRole] = useState<RoleKey>('SWE');
    const [resumeText, setResumeText] = useState<string>('');
    const [isVoiceMode, setIsVoiceMode] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isFinishing, setIsFinishing] = useState(false);

    useEffect(() => {
        // Read selected role and resume from session storage
        if (typeof window !== 'undefined') {
            const savedRole = sessionStorage.getItem('interview_role') as RoleKey;
            if (savedRole && (savedRole === 'SWE' || savedRole === 'PM' || savedRole === 'UX')) {
                setRole(savedRole);
            }
            const savedResumeText = sessionStorage.getItem('active_resume_text');
            if (savedResumeText) {
                setResumeText(savedResumeText);
            }
        }
    }, []);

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
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                setUserInput(finalTranscript || interimTranscript);
            };
        }
    }, []);

    useEffect(() => {
        if (isListening) {
            recognitionRef.current?.start();
        } else {
            recognitionRef.current?.stop();
        }
    }, [isListening]);

    const speak = (text: string) => {
        if (isVoiceMode && typeof window !== 'undefined') {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }

        // Auto-speak the last AI message if in voice mode
        const lastMessage = messages[messages.length - 1];
        if (lastMessage?.role === 'ai' && !isTyping) {
            speak(lastMessage.content);
        }
    }, [messages, isTyping, isVoiceMode]);

    const handleSend = async () => {
        if (!userInput.trim() || isTyping) return;

        // Optimistic update of UI
        const newMessage: Message = { role: 'user', content: userInput, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, newMessage]);
        setUserInput("");
        setIsTyping(true);
        setIsListening(false); // Stop listening after sending

        // Call service to get AI response
        const updatedState = await sessionService.addUserMessage(userInput);
        setMessages(updatedState.messages);
        setIsTyping(false);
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
                    role,
                    difficulty: 'Senior'
                })
            });

            if (res.ok) {
                const data = await res.json();
                router.push(`/interviews/report/${data.id}`);
            } else {
                alert("Failed to generate report. Please try again.");
                setIsFinishing(false);
            }
        } catch (e) {
            console.error(e);
            alert("An error occurred while evaluating.");
            setIsFinishing(false);
        }
    };

    return (
        <div className={styles.container}>
            {isFinishing && (
                <div className={styles.finishingOverlay}>
                    <div className={styles.finishingCard}>
                        <Loader2 className={styles.spinner} size={48} />
                        <h2 className="gradient-text">Analyzing Performance</h2>
                        <p>Our AI is evaluating your responses using the STAR method...</p>
                    </div>
                </div>
            )}

            <div className={styles.mainInterface}>
                <div className={`${styles.aiAvatarSection} glass`}>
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
                    </div>
                </div>

                <div className={`${styles.transcriptSection} glass`}>
                    <div className={styles.scrollArea} ref={scrollRef}>
                        {messages.map((m, i) => (
                            <div key={i} className={`${styles.message} ${m.role === 'ai' ? styles.aiMsg : styles.userMsg} animate-fade-in`}>
                                <span className={styles.roleLabel}>{m.role === 'ai' ? 'INTERVIEWER' : 'YOU'}</span>
                                <p>{m.content}</p>
                                <span className={styles.timeTag}>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        ))}
                        {isTyping && (
                            <div className={`${styles.message} ${styles.aiMsg} ${styles.typing}`}>
                                <div className={styles.dot}></div>
                                <div className={styles.dot}></div>
                                <div className={styles.dot}></div>
                            </div>
                        )}
                    </div>

                    <div className={styles.inputArea}>
                        <button
                            className={`${styles.voiceToggle} ${isVoiceMode ? styles.activeVoice : ''}`}
                            onClick={() => setIsVoiceMode(!isVoiceMode)}
                            title="Toggle Voice Mode"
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
                                    disabled={isFinishing}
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
                    <h3>Live Insights</h3>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statInfo}>
                        <span>Real-time Readiness</span>
                        <span className={styles.statValue}>{(currentScore * 10).toFixed(0)}%</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${currentScore * 10}%` }}></div>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statInfo}>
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
                    </div>
                </div>

                <div className={styles.actions}>
                    <button
                        className={styles.endBtn}
                        onClick={handleFinishInterview}
                        disabled={isFinishing}
                    >
                        {isFinishing ? "Analysing..." : "End Interview"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterviewRoom;
