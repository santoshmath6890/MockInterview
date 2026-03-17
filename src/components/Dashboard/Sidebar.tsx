"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
    LayoutDashboard, 
    Video, 
    HelpCircle, 
    Library, 
    GraduationCap, 
    Map, 
    Target, 
    FileText, 
    Search, 
    Briefcase, 
    Bookmark, 
    Crown,
    LogOut
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import styles from './Sidebar.module.css';

interface SidebarProps {
    user: any;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <aside className={styles.sidebar}>
            {/* Logo */}
            <div className={styles.logoSection}>
                <Link href="/" className={styles.logoLink}>
                    <Image
                        src="/brand/logo.png"
                        alt="InterviewMock.ai Logo"
                        width={180}
                        height={60}
                        style={{ height: '40px', width: 'auto', borderRadius: '8px' }}
                    />
                </Link>
            </div>

            {/* Upgrade Banner */}
            <div className={styles.upgradeSection}>
                <button className={styles.upgradeBtn}>
                    <Crown size={16} className={styles.upgradeIcon} />
                    <span>Upgrade to Pro</span>
                </button>
            </div>

            <div className={styles.scrollArea}>
                {/* PRACTICE */}
                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>PRACTICE</h4>
                    <Link href="/dashboard" className={`${styles.navItem} ${isActive('/dashboard') ? styles.active : ''}`}>
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/interviews/start" className={styles.navItem}>
                        <Video size={18} />
                        <span>AI Interview</span>
                    </Link>
                    <Link href="/quiz" className={styles.navItem}>
                        <HelpCircle size={18} />
                        <span>Quiz</span>
                    </Link>
                </div>

                {/* LEARNING */}
                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>LEARNING</h4>
                    <Link href="/questions" className={styles.navItem}>
                        <Library size={18} />
                        <span>Questions <span className={styles.badge}>10K+</span></span>
                    </Link>
                    <Link href="/courses" className={styles.navItem}>
                        <GraduationCap size={18} />
                        <span>Courses</span>
                    </Link>
                    <Link href="/paths" className={styles.navItem}>
                        <Map size={18} />
                        <span>Study Paths</span>
                    </Link>
                    <Link href="/assessments" className={styles.navItem}>
                        <Target size={18} />
                        <span>Assessments</span>
                    </Link>
                </div>

                {/* CAREER */}
                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>CAREER</h4>
                    <Link href="/resume" className={styles.navItem}>
                        <FileText size={18} />
                        <span>Resume Builder</span>
                    </Link>
                    <Link href="/resume-analyzer" className={styles.navItem}>
                        <Search size={18} />
                        <span>Resume Analyzer</span>
                    </Link>
                    <Link href="/jobs" className={styles.navItem}>
                        <Briefcase size={18} />
                        <span>Job Board <span className={styles.badge}>40K+</span></span>
                    </Link>
                    <Link href="/saved-jobs" className={styles.navItem}>
                        <Bookmark size={18} />
                        <span>Saved Jobs</span>
                    </Link>
                </div>
            </div>

            {/* User Profile Footer */}
            <div className={styles.userFooter}>
                <div className={styles.userInfo}>
                    <div className={styles.avatar}>
                        {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div className={styles.userDetails}>
                        <span className={styles.userName}>{user?.name?.split(' ')[0] || 'User'}</span>
                        <span className={styles.userEmail}>{user?.email || 'user@example.com'}</span>
                    </div>
                </div>
                <button title="Sign Out" className={styles.logoutBtn} onClick={() => signOut({ callbackUrl: '/' })}>
                    <LogOut size={16} />
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
