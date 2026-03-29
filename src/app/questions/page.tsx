"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Dashboard/Sidebar';
import TopHeader from '@/components/Dashboard/TopHeader';
import { 
    Database, Code, Globe, 
    MessageSquare, ChevronRight, 
    Layers, Cpu, BookOpen 
} from 'lucide-react';
import styles from './Questions.module.css';
import Link from 'next/link';

const categories = [
    {
        id: 'dsa',
        title: 'Data Structures',
        icon: <Layers size={24} />,
        color: '#3b82f6',
        questions: 45,
        difficulty: 'Easy to Hard',
        topics: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Heaps']
    },
    {
        id: 'algo',
        title: 'Algorithms',
        icon: <Cpu size={24} />,
        color: '#a855f7',
        questions: 60,
        difficulty: 'Intermediate to Expert',
        topics: ['Sorting', 'Searching', 'Dynamic Programming', 'Recursion', 'Greedy']
    },
    {
        id: 'design',
        title: 'System Design',
        icon: <Globe size={24} />,
        color: '#10b981',
        questions: 25,
        difficulty: 'Advanced',
        topics: ['Scalability', 'Load Balancers', 'Microservices', 'Caching', 'Message Queues']
    },
    {
        id: 'dbms',
        title: 'DBMS & OS',
        icon: <Database size={24} />,
        color: '#f59e0b',
        questions: 30,
        difficulty: 'Basic to Advanced',
        topics: ['SQL Queries', 'indexing', 'Transactions', 'Normalization', 'Processes']
    },
    {
        id: 'behavioral',
        title: 'Behavioral Interviews',
        icon: <MessageSquare size={24} />,
        color: '#ec4899',
        questions: 20,
        difficulty: 'All Levels',
        topics: ['STAR Method', 'Conflict Resolution', 'Leadership', 'Ownership', 'Culture Fit']
    }
];

export default function QuestionLibrary() {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);

    return (
        <div className={styles.dashboardLayout}>
            <Sidebar user={null} />
            
            <main className={styles.mainContent}>
                <TopHeader userName="Candidate" />
                
                <div className={styles.header}>
                    <div className={styles.titleArea}>
                        <BookOpen size={28} color="var(--primary-blue)" />
                        <div>
                            <h1>Engineering Question Library</h1>
                            <p>Master technical concepts through structured practice paths.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.sidebar}>
                        {categories.map((cat) => (
                            <button 
                                key={cat.id} 
                                className={`${styles.categoryItem} ${selectedCategory.id === cat.id ? styles.active : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                <div className={styles.catIcon} style={{ color: cat.color }}>
                                    {cat.icon}
                                </div>
                                <div className={styles.catInfo}>
                                    <span className={styles.catTitle}>{cat.title}</span>
                                    <span className={styles.catCount}>{cat.questions} Questions</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className={styles.detailArea}>
                        <div className={styles.detailHeader} style={{ borderColor: selectedCategory.color }}>
                            <h2>{selectedCategory.title} Mastery Path</h2>
                            <span className={styles.difficultyBadge}>{selectedCategory.difficulty}</span>
                        </div>

                        <div className={styles.topicsGrid}>
                            {selectedCategory.topics.map((topic, idx) => (
                                <div key={idx} className={styles.topicCard}>
                                    <div className={styles.topicInfo}>
                                        <h3>{topic}</h3>
                                        <p>Concepts, practice questions, and real-world scenarios.</p>
                                    </div>
                                    <Link href={`/quiz?topic=${topic}`} className={styles.practiceBtn}>
                                        <span>Practice</span>
                                        <ChevronRight size={16} />
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <div className={styles.conceptSection}>
                            <h3>Core Concept of the Week</h3>
                            <div className={`${styles.conceptCard} glass`}>
                                <div className={styles.conceptIcon}>💡</div>
                                <div className={styles.conceptContent}>
                                    <h4>{selectedCategory.title} Optimization</h4>
                                    <p>Deep dive into optimizing memory usage and time complexity for high-performance engineering projects. Learn the trade-offs between different implementations.</p>
                                    <button className={styles.readMore}>Read Concept Guide</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
