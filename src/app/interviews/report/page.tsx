import React from 'react';
import styles from './Report.module.css';

const Report = () => {
    const result = {
        role: "Software Engineer",
        score: 8.5,
        categories: [
            { name: "Technical Depth", score: 9.0, comment: "Excellent understanding of system design principles." },
            { name: "Communication", score: 8.2, comment: "Clear, but could work on concise explanations." },
            { name: "Confidence", score: 8.8, comment: "Maintained eye contact and steady tone." },
            { name: "STAR Format", score: 7.5, comment: "Missing clear 'Result' in the second example." }
        ],
        summary: "A very strong candidate with deep technical knowledge. Recommendation: Focus on quantifying results in behavioral questions."
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.scoreCircle}>
                    <span className={styles.scoreValue}>{result.score}</span>
                    <span className={styles.scoreTotal}>/ 10</span>
                </div>
                <div className={styles.headerText}>
                    <h1>Interview Report: {result.role} 🏆</h1>
                    <p className={styles.subtitle}>Session Date: March 9, 2026</p>
                </div>
            </header>

            <section className={styles.categoryGrid}>
                {result.categories.map((cat, idx) => (
                    <div key={idx} className={`${styles.catCard} glass animate-fade-in`}>
                        <div className={styles.catHeader}>
                            <h3>{cat.name}</h3>
                            <span className={styles.catScore}>{cat.score}</span>
                        </div>
                        <p className={styles.comment}>{cat.comment}</p>
                        <div className={styles.progress}><div className={styles.bar} style={{ width: `${cat.score * 10}%` }}></div></div>
                    </div>
                ))}
            </section>

            <section className={`${styles.summaryCard} glass animate-fade-in`}>
                <h3>AI Executive Summary</h3>
                <p>{result.summary}</p>
                <div className={styles.actions}>
                    <button className="premium-btn">Replay Session 🎥</button>
                    <button className="premium-btn" style={{ background: 'var(--surface-light)' }}>Download PDF 📄</button>
                </div>
            </section>
        </div>
    );
};

export default Report;
