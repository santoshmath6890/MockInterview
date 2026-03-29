import React from 'react';
import Link from 'next/link';
import { 
    Video, HelpCircle, Target, FileText, 
    Github, Cpu, Layout, FileSearch 
} from 'lucide-react';
import styles from './QuickAccess.module.css';

const quickAccessItems = [
    {
        title: 'Mock Interview',
        description: 'Practice HR & Technical',
        icon: <Video size={20} />,
        href: '/interviews/start',
        color: '#3b82f6',
        bg: 'rgba(59, 130, 246, 0.15)',
        badge: 'AI'
    },
    {
        title: 'Coding Mode',
        description: 'DSA & Algorithms',
        icon: <Cpu size={20} />,
        href: '/interviews/room?mode=coding',
        color: '#a855f7',
        bg: 'rgba(168, 85, 247, 0.15)',
        badge: 'Live'
    },
    {
        title: 'System Design',
        description: 'Scalable Architecture',
        icon: <Layout size={20} />,
        href: '/interviews/room?mode=design',
        color: '#10b981',
        bg: 'rgba(16, 184, 129, 0.15)',
        badge: 'PRO'
    },
    {
        title: 'Resume ATS',
        description: 'Optimizer & Scorer',
        icon: <FileSearch size={20} />,
        href: '/resume',
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.15)',
        badge: 'New'
    },
    {
        title: 'GitHub Repos',
        description: 'Project-based Drills',
        icon: <Github size={20} />,
        href: '/projects',
        color: '#6366f1',
        bg: 'rgba(99, 102, 241, 0.15)',
        badge: 'Connect'
    },
    {
        title: 'Knowledge Quizzes',
        description: 'Category-wise MCQ',
        icon: <HelpCircle size={20} />,
        href: '/quiz',
        color: '#ec4899',
        bg: 'rgba(236, 72, 153, 0.15)',
        badge: ''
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
