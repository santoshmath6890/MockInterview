"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
    LayoutDashboard, 
    Video, 
    Cpu,
    Layout,
    HelpCircle, 
    Map, 
    Target, 
    FileSearch,
    Github,
    Sparkles,
    Code2,
    LogOut
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import styles from './Sidebar.module.css';

interface SidebarProps {
    user: any;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path || (path !== '/dashboard' && pathname.startsWith(path));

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


            <div className={styles.scrollArea}>
                {/* INTERVIEW PREP */}
                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>PREPARATION</h4>
                    <Link href="/dashboard" className={`${styles.navItem} ${isActive('/dashboard') ? styles.active : ''}`}>
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/interviews/start" className={`${styles.navItem} ${isActive('/interviews') ? styles.active : ''}`}>
                        <Video size={18} />
                        <span>Mock Interview</span>
                    </Link>
                    <Link href="/interviews/room?mode=coding" className={`${styles.navItem} ${isActive('/interviews/room?mode=coding') ? styles.active : ''}`}>
                        <Cpu size={18} />
                        <span>Coding Mode</span>
                    </Link>
                    <Link href="/interviews/room?mode=design" className={`${styles.navItem} ${isActive('/interviews/room?mode=design') ? styles.active : ''}`}>
                        <Layout size={18} />
                        <span>System Design</span>
                    </Link>
                </div>

                {/* SELF-STUDY */}
                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>SELF-STUDY</h4>
                    <Link href="/quiz" className={`${styles.navItem} ${isActive('/quiz') ? styles.active : ''}`}>
                        <HelpCircle size={18} />
                        <span>Knowledge Quiz</span>
                    </Link>
                    <Link href="/paths" className={`${styles.navItem} ${isActive('/paths') ? styles.active : ''}`}>
                        <Map size={18} />
                        <span>Study Paths</span>
                    </Link>
                    <Link href="/assessments" className={`${styles.navItem} ${isActive('/assessments') ? styles.active : ''}`}>
                        <Target size={18} />
                        <span>Skill Assessments</span>
                    </Link>
                </div>

                {/* PROFILE & TOOLS */}
                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>TOOLS</h4>
                    <Link href="/resume" className={`${styles.navItem} ${isActive('/resume') ? styles.active : ''}`}>
                        <Sparkles size={18} />
                        <span>Resume Assistant</span>
                    </Link>
                    <Link href="/projects" className={`${styles.navItem} ${isActive('/projects') ? styles.active : ''}`}>
                        <Github size={18} />
                        <span>GitHub Connect</span>
                    </Link>
                </div>

                <div className={styles.navSection}>
                    <h4 className={styles.sectionHeader}>PRACTICE</h4>
                    <Link href="/practice" className={`${styles.navItem} ${isActive('/practice') ? styles.active : ''}`}>
                        <Code2 size={18} />
                        <span>Coding Practice</span>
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
