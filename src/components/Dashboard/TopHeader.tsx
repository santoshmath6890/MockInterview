import React from 'react';
import { RefreshCcw } from 'lucide-react';
import styles from './TopHeader.module.css';

interface TopHeaderProps {
    userName: string;
}

const TopHeader: React.FC<TopHeaderProps> = ({ userName }) => {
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
                <span className={styles.lastUpdated}>Updated just now</span>
                <button className={styles.refreshBtn} onClick={handleRefresh}>
                    <RefreshCcw size={16} />
                    <span>Refresh</span>
                </button>
            </div>
        </div>
    );
};

export default TopHeader;
