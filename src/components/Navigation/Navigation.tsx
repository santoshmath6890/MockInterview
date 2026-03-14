"use client";

import React from 'react';
import Link from 'next/link';
import { useSession, signOut, signIn } from 'next-auth/react';
import { LogOut, User, LogIn } from 'lucide-react';
import styles from './Navigation.module.css';

const Navigation = () => {
    const { data: session, status } = useSession();

    return (
        <nav className={`${styles.nav} glass`}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">
                        <span className="gradient-text">InterviewMock.ai</span>
                    </Link>
                </div>
                <div className={styles.links}>
                    <Link href="/dashboard" className={styles.link}>Dashboard</Link>
                    <Link href="/interviews" className={styles.link}>My Interviews</Link>
                    <Link href="/mentor" className={styles.link}>Mentors</Link>
                </div>
                <div className={styles.profileArea}>
                    {status === 'authenticated' ? (
                        <>
                            <div className={styles.profile}>
                                <div className={styles.avatar}>
                                    {session.user?.name ? session.user.name.charAt(0) : <User size={18} />}
                                </div>
                                <span className={styles.userName}>{session.user?.name}</span>
                            </div>
                            <button
                                onClick={() => signOut({ callbackUrl: '/' })}
                                className={styles.signOutBtn}
                                title="Sign Out"
                            >
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => signIn()}
                            className={styles.signInBtn}
                        >
                            <LogIn size={18} />
                            <span>Sign In</span>
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
