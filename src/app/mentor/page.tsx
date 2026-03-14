"use client";

import React, { useState } from 'react';
import styles from './Mentor.module.css';

const mentorsData = [
    { id: '1', name: 'Dr. Sarah Chen', expertise: 'Senior Staff Engineer @ Google', rating: 4.9, count: 120, tags: ['Backend', 'System Design', 'FAANG Prep'], price: '$120/hr', avatar: '👩‍💻' },
    { id: '2', name: 'Marcus Rodriguez', expertise: 'Director of Product @ Meta', rating: 4.8, count: 85, tags: ['Strategy', 'Execution', 'Case Study'], price: '$150/hr', avatar: '👨‍💼' },
    { id: '3', name: 'Lena Volkov', expertise: 'Staff UX Designer @ Airbnb', rating: 5.0, count: 42, tags: ['Portfolio', 'Prototyping', 'Interviews'], price: '$95/hr', avatar: '🎨' },
    { id: '4', name: 'Karthik Raja', expertise: 'Senior Data Scientist @ Netflix', rating: 4.7, count: 64, tags: ['Python', 'SQL', 'ML Operations'], price: '$110/hr', avatar: '📊' },
];

const MentorPage = () => {
    const [filter, setFilter] = useState('All');

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className="gradient-text animate-fade-in">Find Your Career Mentor</h1>
                <p className={styles.subtitle}>Get 1-on-1 feedback from experts at top tech companies.</p>
            </header>

            <div className={styles.filterBar}>
                {['All', 'Engineering', 'Product', 'Design', 'Data'].map(tag => (
                    <button
                        key={tag}
                        className={`${styles.filterBtn} ${filter === tag ? styles.active : ''}`}
                        onClick={() => setFilter(tag)}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className={styles.mentorGrid}>
                {mentorsData.map((mentor) => (
                    <div key={mentor.id} className={`${styles.mentorCard} glass animate-fade-in`}>
                        <div className={styles.avatar}>{mentor.avatar}</div>
                        <div className={styles.mentorInfo}>
                            <h3>{mentor.name}</h3>
                            <p className={styles.expertise}>{mentor.expertise}</p>

                            <div className={styles.stats}>
                                <span className={styles.rating}>⭐ {mentor.rating}</span>
                                <span className={styles.sessions}>{mentor.count} sessions completed</span>
                            </div>

                            <div className={styles.tags}>
                                {mentor.tags.map(tag => (
                                    <span key={tag} className={styles.tag}>{tag}</span>
                                ))}
                            </div>

                            <div className={styles.footer}>
                                <span className={styles.price}>{mentor.price}</span>
                                <button className="premium-btn">Book Session</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MentorPage;
