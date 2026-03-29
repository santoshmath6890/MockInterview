"use client";

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { Mail, Lock, Chrome, ArrowRight, Loader2 } from 'lucide-react';
import styles from './SignIn.module.css';

const SignInPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGoogleSignIn = () => {
        setError(null);
        setLoading('google');
        signIn('google', { callbackUrl: '/dashboard' });
    };

    const handleCredentialsSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading('credentials');
        const result = await signIn('credentials', {
            email,
            password,
            redirect: false,
            callbackUrl: '/dashboard',
        });
        
        if (result?.error) {
            setError('Invalid email or password. Please try again.');
            setLoading(null);
        } else if (result?.url) {
            window.location.href = result.url;
        }
    };

    return (
        <div className={styles.wrapper}>
            <div className={`${styles.card} glass`}>
                <div className={styles.header}>
                    <h1 className="gradient-text">Welcome Back</h1>
                    <p>Level up your career with AI-powered mock interviews</p>
                </div>

                {error && (
                    <div className={styles.errorAlert}>
                        {error}
                    </div>
                )}
                <div className={styles.content}>
                    <button
                        onClick={handleGoogleSignIn}
                        className={styles.googleBtn}
                        disabled={!!loading}
                    >
                        {loading === 'google' ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <Chrome size={20} />
                        )}
                        <span>Continue with Google</span>
                    </button>

                    <div className={styles.divider}>
                        <span>or continue with email</span>
                    </div>

                    <form onSubmit={handleCredentialsSignIn} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Email</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Password</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} className={styles.inputIcon} />
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    autoComplete="current-password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={styles.submitBtn}
                            disabled={!!loading}
                        >
                            {loading === 'credentials' ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>

                        <div className={styles.secondaryAction}>
                            <div className={styles.actionDivider}>
                                <span>or</span>
                            </div>
                            <button 
                                type="button"
                                onClick={() => window.location.href = '/auth/signup'}
                                className={styles.ghostBtn}
                            >
                                Create a new account
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className={styles.blob1}></div>
            <div className={styles.blob2}></div>
        </div>
    );
};

export default SignInPage;
