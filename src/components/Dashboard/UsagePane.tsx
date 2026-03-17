import React from 'react';
import styles from './UsagePane.module.css';

const usageData = [
    { label: 'Interviews', used: 0, limit: 3 },
    { label: 'Quizzes', used: 0, limit: 10 },
    { label: 'Assessments', used: 0, limit: 2 },
    { label: 'AI Questions', used: 0, limit: 20 },
];

const UsagePane: React.FC = () => {
    return (
        <div className={`${styles.container} glass`}>
            <div className={styles.header}>
                <h3>Subscription &amp; Usage</h3>
                <span className={styles.freeBadge}>FREE</span>
            </div>

            <div className={styles.billingInfo}>
                <div className={styles.billingRow}>
                    <span className={styles.daysRemaining}>27 days remaining</span>
                    <span className={styles.period}>5/31d</span>
                </div>
                {/* Progress bar for billing period */}
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: '16%' }} /> {/* 5/31 roughly */}
                </div>
                <div className={styles.billingDates}>
                    <span>Mar 13</span>
                    <span>Renews Apr 13</span>
                </div>
            </div>

            <div className={styles.limitsList}>
                {usageData.map((item, idx) => (
                    <div key={idx} className={styles.limitItem}>
                        <div className={styles.limitLabel}>
                            <div className={styles.circleIcon} />
                            <span>{item.label}</span>
                        </div>
                        <div className={styles.limitValues}>
                            <span className={styles.used}>{item.used}</span>
                            <span className={styles.slash}>/</span>
                            <span className={styles.max}>{item.limit}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UsagePane;
