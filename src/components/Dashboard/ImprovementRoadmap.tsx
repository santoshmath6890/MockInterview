"use client";

import React from 'react';
import { Calendar, CheckCircle2, Circle, TrendingUp } from 'lucide-react';
import styles from './ImprovementRoadmap.module.css';

interface RoadmapStep {
    week: number;
    title: string;
    focus: string;
    completed: boolean;
    tasks: string[];
}

const mockRoadmap: RoadmapStep[] = [
    {
        week: 1,
        title: "DSA Foundations",
        focus: "Arrays, Linked Lists, & Complexity",
        completed: true,
        tasks: ["Reverse a linked list", "Two-pointer patterns", "Space-time trade-offs"]
    },
    {
        week: 2,
        title: "System Design Basics",
        focus: "Scalability & Load Balancing",
        completed: false,
        tasks: ["Horizontal vs Vertical scaling", "Nginx configuration", "Caching strategies"]
    },
    {
        week: 3,
        title: "Behavioral Excellence",
        focus: "STAR Method & Leadership",
        completed: false,
        tasks: ["Draft 3 conflict resolution stories", "Practice 'Tell me about a time...'", "Body language review"]
    },
    {
        week: 4,
        title: "Mock Marathon",
        focus: "Full Technical Drills",
        completed: false,
        tasks: ["Complete 3 Full-stack mocks", "System Design deep-dive", "Final resume polish"]
    }
];

export default function ImprovementRoadmap() {
    return (
        <div className={`${styles.container} glass`}>
            <div className={styles.header}>
                <div className={styles.titleArea}>
                    <TrendingUp size={20} color="var(--primary-blue)" />
                    <h3>Your Improvement Roadmap</h3>
                </div>
                <div className={styles.progressText}>Step 2 of 4</div>
            </div>

            <div className={styles.timeline}>
                {mockRoadmap.map((step) => (
                    <div key={step.week} className={`${styles.step} ${step.completed ? styles.completed : ''}`}>
                        <div className={styles.marker}>
                            {step.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                            {step.week < 4 && <div className={styles.line} />}
                        </div>
                        <div className={styles.content}>
                            <div className={styles.stepHeader}>
                                <h4>Week {step.week}: {step.title}</h4>
                                <span className={styles.focus}>{step.focus}</span>
                            </div>
                            <ul className={styles.taskList}>
                                {step.tasks.map((task, i) => (
                                    <li key={i}>{task}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

            <button className={styles.actionBtn}>
                <Calendar size={16} />
                <span>Schedule Next Session</span>
            </button>
        </div>
    );
}
