import React from 'react';
import Link from 'next/link';
import { Video, HelpCircle, Target, FileText, Briefcase, MessageSquare, GraduationCap, Library } from 'lucide-react';
import styles from './QuickAccess.module.css';

const quickAccessItems = [
    {
        title: 'Interview',
        description: 'Practice mock interviews',
        icon: <Video size={20} />,
        href: '/interviews/start',
        color: '#3b82f6',
        bg: 'rgba(59, 130, 246, 0.15)',
        badge: ''
    },
    {
        title: 'Quiz',
        description: 'Test your knowledge',
        icon: <HelpCircle size={20} />,
        href: '/quiz',
        color: '#a855f7',
        bg: 'rgba(168, 85, 247, 0.15)',
        badge: ''
    },
    {
        title: 'Assessments',
        description: 'Skill assessments',
        icon: <Target size={20} />,
        href: '/assessments',
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.15)',
        badge: ''
    },
    {
        title: 'Resume',
        description: 'AI-powered builder',
        icon: <FileText size={20} />,
        href: '/resume',
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.15)',
        badge: ''
    },
    {
        title: 'Jobs',
        description: 'Find opportunities',
        icon: <Briefcase size={20} />,
        href: '/jobs',
        color: '#6366f1',
        bg: 'rgba(99, 102, 241, 0.15)',
        badge: '40K+'
    },
    {
        title: 'Forum',
        description: 'Join discussions',
        icon: <MessageSquare size={20} />,
        href: '/forum',
        color: '#ec4899',
        bg: 'rgba(236, 72, 153, 0.15)',
        badge: ''
    },
    {
        title: 'Courses',
        description: 'Learn new skills',
        icon: <GraduationCap size={20} />,
        href: '/courses',
        color: '#14b8a6',
        bg: 'rgba(20, 184, 166, 0.15)',
        badge: ''
    },
    {
        title: 'Questions',
        description: 'Practice Q&A',
        icon: <Library size={20} />,
        href: '/questions',
        color: '#f97316',
        bg: 'rgba(249, 115, 22, 0.15)',
        badge: '10K+'
    }
];

const QuickAccess: React.FC = () => {
    return (
        <div className={`${styles.container} glass`}>
            <div className={styles.header}>
                <div className={styles.titleInfo}>
                    <div className={styles.boltIcon}>⚡</div>
                    <div>
                        <h3>Quick Access</h3>
                        <p>Jump to your favorite tools</p>
                    </div>
                </div>
                <div className={styles.toolsCount}>8 tools</div>
            </div>

            <div className={styles.grid}>
                {quickAccessItems.map((item, idx) => (
                    <Link href={item.href} key={idx} className={styles.card}>
                        <div className={styles.iconWrapper} style={{ background: item.bg, color: item.color }}>
                            {item.icon}
                        </div>
                        <h4 className={styles.cardTitle}>{item.title}</h4>
                        <p className={styles.cardDesc}>{item.description}</p>
                        {item.badge && <span className={styles.badge}>{item.badge}</span>}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default QuickAccess;
