"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Eye, EyeOff, Loader2, ArrowRight, CheckCircle2, Chrome } from 'lucide-react';
import { signIn } from 'next-auth/react';
import styles from './SignUp.module.css';

const SignUpPage = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        setError(null);
    };

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateEmail(formData.email)) {
            setError("Please enter a valid email address.");
            return;
        }
        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    password: formData.password
                })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Signup failed");
            }

            setSuccess(true);
            setTimeout(() => {
                router.push('/auth/signin?signup=success');
            }, 2000);

        } catch (err: any) {
            setError(err.message);
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className={styles.wrapper}>
                <div className={`${styles.card} glass`} style={{textAlign: 'center'}}>
                    <div style={{display: 'flex', justifyContent: 'center', marginBottom: '24px'}}>
                        <CheckCircle2 color="#10b981" size={64} />
                    </div>
                    <h1 className="gradient-text" style={{fontSize: '28px', fontWeight: 'bold', marginBottom: '16px'}}>Welcome to InterviewMock!</h1>
                    <p style={{color: '#94a3b8'}}>Account created successfully. Redirecting to login...</p>
                </div>
            </div>
        );
    }

    const isFormValid = formData.firstName && formData.lastName && validateEmail(formData.email) && formData.password.length >= 8 && formData.password === formData.confirmPassword;

    return (
        <div className={styles.wrapper}>
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <h1 className="gradient-text">Create Account</h1>
                    <p>Start your journey to landing your dream job</p>
                </div>

                <div className={styles.content}>
                    <button
                        type="button"
                        onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
                        className={styles.googleBtn}
                    >
                        <Chrome size={20} />
                        <span>Continue with Google</span>
                    </button>

                    <div className={styles.divider}>
                        <span>or join with email</span>
                    </div>

                    <form onSubmit={handleSignUp} className={styles.form}>
                        <div className={styles.row}>
                            <div className={styles.inputGroup}>
                                <label htmlFor="firstName">First Name</label>
                                <div className={styles.inputWrapper}>
                                    <input id="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" required autoComplete="given-name" />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label htmlFor="lastName">Last Name</label>
                                <div className={styles.inputWrapper}>
                                    <input id="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required autoComplete="family-name" />
                                </div>
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email Address</label>
                            <div className={styles.inputWrapper}>
                                <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required autoComplete="email" />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    id="password" 
                                    value={formData.password} 
                                    onChange={handleChange} 
                                    placeholder="••••••••" 
                                    required 
                                    autoComplete="new-password"
                                />
                                <button type="button" className={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <p className={`${styles.passwordHint} ${formData.password.length > 0 && formData.password.length < 8 ? styles.errorMsg : ''}`}>
                                Use 8 or more characters with a mix of letters, numbers & symbols
                            </p>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    type="password" 
                                    id="confirmPassword" 
                                    value={formData.confirmPassword} 
                                    onChange={handleChange} 
                                    placeholder="••••••••" 
                                    required 
                                    autoComplete="new-password"
                                />
                            </div>
                            {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                                <span className={styles.errorMsg}>Passwords do not match</span>
                            )}
                        </div>

                        {error && <div className={styles.errorMsg}>{error}</div>}

                        <button 
                            type="submit" 
                            disabled={loading || !isFormValid}
                            className={styles.submitBtn}
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                <>
                                    <span>Create Account</span>
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className={styles.loginFooter}>
                    Already have an account? <a href="/auth/signin">Log in</a>
                </div>
            </div>

            <div className={styles.blob1}></div>
            <div className={styles.blob2}></div>
        </div>
    );
};

export default SignUpPage;
