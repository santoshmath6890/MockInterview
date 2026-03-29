
'use client';

import React, { useState } from 'react';
import { 
    LayoutDashboard, 
    Search, 
    Edit3, 
    Target, 
    ArrowLeft,
    ChevronLeft,
    Sparkles,
    History,
    FileText,
    TrendingUp
} from 'lucide-react';
import ResumeAnalyzer from './ResumeAnalyzer';
import ResumeBuilder from './ResumeBuilder';
import JobMatch from './JobMatch';
import styles from './ResumeAssistant.module.css';

type Feature = 'dashboard' | 'analyzer' | 'builder' | 'matcher';

export default function ResumeAssistant() {
    const [activeTab, setActiveTab] = useState<Feature>('analyzer');

    const renderContent = () => {
        switch(activeTab) {
            case 'analyzer': return <ResumeAnalyzer />;
            case 'builder': return <ResumeBuilder />;
            case 'matcher': return <JobMatch />;
            case 'dashboard': return <ResumeDashboard />;
            default: return <ResumeAnalyzer />;
        }
    };

    return (
        <div className={styles.container}>
            {/* SUB-SIDEBAR */}
            <aside className={`${styles.sidebar} glass`}>
                <div className={styles.sideHeader}>
                    <Sparkles size={20} color="var(--primary-blue)" />
                    <h3>Career Assistant</h3>
                </div>

                <nav className={styles.sideNav}>
                    <button 
                        className={activeTab === 'dashboard' ? styles.active : ''} 
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <LayoutDashboard size={18} /> Dashboard
                    </button>
                    <button 
                        className={activeTab === 'analyzer' ? styles.active : ''} 
                        onClick={() => setActiveTab('analyzer')}
                    >
                        <Search size={18} /> Resume Analyzer
                    </button>
                    <button 
                        className={activeTab === 'builder' ? styles.active : ''} 
                        onClick={() => setActiveTab('builder')}
                    >
                        <Edit3 size={18} /> Resume Builder
                    </button>
                    <button 
                        className={activeTab === 'matcher' ? styles.active : ''} 
                        onClick={() => setActiveTab('matcher')}
                    >
                        <Target size={18} /> Job Match
                    </button>
                </nav>

                <div className={styles.sideFooter}>
                    <div className={styles.historyCard}>
                        <span><History size={12} /> Recent Versions</span>
                        <div className={styles.historyItem}>Frontend_Senior_v2.pdf</div>
                        <div className={styles.historyItem}>Backend_Google_v1.pdf</div>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className={styles.main}>
                <header className={styles.topBar}>
                    <div className={styles.breadcrumb}>
                        <span>Resume Assistant</span>
                        <ChevronLeft size={14} className={styles.rotate} />
                        <span className={styles.activeTabName}>
                            {activeTab === 'analyzer' ? 'Analyzer' : 
                             activeTab === 'builder' ? 'Builder' : 
                             activeTab === 'matcher' ? 'Job Match' : 'Dashboard'}
                        </span>
                    </div>
                </header>

                <div className={styles.contentScroll}>
                    {renderContent()}
                </div>
            </main>
        </div>
    );
}

function ResumeDashboard() {
    return (
        <div className={styles.dashboard}>
            <div className={styles.dashHeader}>
                <h1 className="gradient-text">Resume Intelligence Dashboard</h1>
                <p>Track your resume performance and ATS compatibility.</p>
            </div>

            <div className={styles.statsGrid}>
                <div className={`${styles.statsCard} glass`}>
                    <div className={styles.sIcon}><TrendingUp size={24} /></div>
                    <div className={styles.sText}>
                        <span className={styles.sVal}>88%</span>
                        <span className={styles.sLab}>Avg. ATS Score</span>
                    </div>
                </div>
                <div className={`${styles.statsCard} glass`}>
                    <div className={styles.sIcon}><FileText size={24} /></div>
                    <div className={styles.sText}>
                        <span className={styles.sVal}>12</span>
                        <span className={styles.sLab}>Versions Created</span>
                    </div>
                </div>
            </div>

            <div className={`${styles.historyGraph} glass`}>
                <h3>Score History</h3>
                <div className={styles.mockGraph}>
                    {/* Simplified mock graph with divs */}
                    {[45, 62, 58, 75, 82, 88].map((h, i) => (
                        <div key={i} className={styles.graphBar} style={{height: `${h}%`}}>
                            <span className={styles.graphVal}>{h}</span>
                        </div>
                    ))}
                </div>
                <div className={styles.graphLabels}>
                    <span>Mar 10</span>
                    <span>Mar 15</span>
                    <span>Mar 20</span>
                    <span>Mar 25</span>
                    <span>Today</span>
                </div>
            </div>
        </div>
    );
}
