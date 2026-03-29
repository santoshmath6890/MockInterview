"use client";

import React from 'react';
import { RefreshCcw, Flame, Trophy } from 'lucide-react';
import styles from './TopHeader.module.css';

interface TopHeaderProps {
    userName: string;
    streak?: number;
    points?: number;
}

const TopHeader: React.FC<TopHeaderProps> = ({ userName, streak = 0, points = 0 }) => {
    // Generate greeting based on time of day
    const hour = new Date().getHours();
    let greeting = 'Good evening';
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';

    const handleRefresh = () => {
        window.location.reload();
    };

    return (
        <div className={styles.header}>
            <div className={styles.greetingSection}>
                <h1>{greeting}, {userName}!</h1>
                <p>Ready to ace your next interview? Let's practice.</p>
            </div>
            
            <div className={styles.actions}>
                <div className={styles.gamification}>
                    <div className={styles.stat} title="Preparation Streak">
                        <Flame size={18} color="#f97316" fill="#f97316" />
                        <span>{streak}d Streak</span>
                    </div>
                    <div className={styles.stat} title="Total Points">
                        <Trophy size={18} color="#f59e0b" fill="#f59e0b" />
                        <span>{points} XP</span>
                    </div>
                </div>
                <div className={styles.divider} />
                <button className={styles.refreshBtn} onClick={handleRefresh}>
                    <RefreshCcw size={16} />
                    <span>Refresh</span>
                </button>
            </div>
        </div>
    );
};

export default TopHeader;
