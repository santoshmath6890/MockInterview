"use client";

import React from 'react';
import Link from 'next/link';
import { useSession, signOut, signIn } from 'next-auth/react';
import { LogOut, User, LogIn, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Navigation.module.css';

const Navigation = () => {
    const { data: session, status } = useSession();
    const pathname = usePathname();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    // Hide global navigation on the dashboard to allow for a dedicated sidebar
    if (pathname?.startsWith('/dashboard')) {
        return null;
    }

    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logoLink}>
                    <Image
                        src="/brand/logo.png"
                        alt="InterviewMock.ai Logo"
                        width={280}
                        height={90}
                        style={{ height: '70px', width: 'auto', borderRadius: '10px' }}
                        priority
                    />
                </Link>

                {/* Desktop Nav Links */}
                <div className={styles.links}>
                    <Link href="/interviews/start" className={styles.link}>AI Interview</Link>
                    <Link href="/practice" className={styles.link}>Practice &amp; Learning</Link>
                    <Link href="/resume" className={styles.link}>AI Resume Builder</Link>
                    <Link href="/dashboard" className={styles.link}>Dashboard</Link>
                    <a href="#pricing" className={styles.link}>Pricing</a>
                </div>

                {/* Auth Area */}
                <div className={styles.authArea}>
                    {!mounted ? null : status === 'authenticated' ? (
                        <>
                            <div className={styles.profile}>
                                <div className={styles.avatar}>
                                    {session.user?.name ? session.user.name.charAt(0).toUpperCase() : <User size={16} />}
                                </div>
                                <span className={styles.userName}>{session.user?.name?.split(' ')[0]}</span>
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
                        <>
                            <button onClick={() => signIn()} className={styles.signInBtn}>Sign In</button>
                            <button onClick={() => signIn()} className={styles.startFreeBtn}>Start Free</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
