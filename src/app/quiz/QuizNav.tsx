"use client";

import React, { useState, useEffect } from 'react';
import { Search, List, Clock, Sparkles } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import styles from './quiz.module.css';
import QuizGeneratorModal from '@/components/Quiz/QuizGeneratorModal';

export default function QuizNav() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
    const searchParams = useSearchParams();
    const tab = searchParams.get('tab');

    useEffect(() => {
        const handleOpenModal = (e: any) => {
            if (e.detail?.category) {
                setSelectedCategory(e.detail.category);
            }
            setIsModalOpen(true);
        };
        window.addEventListener('openQuizModal', handleOpenModal);
        return () => window.removeEventListener('openQuizModal', handleOpenModal);
    }, []);

    return (
        <>
            <div className={styles.navSection}>
                <div className={styles.tabs}>
                    <button 
                        className={`${styles.tab} ${!tab || tab === 'categories' ? styles.activeTab : ''}`}
                        onClick={() => window.location.href = '/quiz'}
                    >
                        <List size={16} /> Categories
                    </button>
                    <button 
                        className={`${styles.tab} ${tab === 'history' ? styles.activeTab : ''}`}
                        onClick={() => window.location.href = '/quiz?tab=history'}
                    >
                        <Clock size={16} /> History
                    </button>
                </div>

                <button 
                    className={styles.createQuiz}
                    onClick={() => setIsModalOpen(true)}
                >
                    <Sparkles size={16} /> Create Quiz
                </button>

                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} size={18} />
                    <input 
                        type="text" 
                        placeholder="Search categories..." 
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <QuizGeneratorModal 
                isOpen={isModalOpen} 
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedCategory(undefined);
                }} 
                defaultCategory={selectedCategory}
            />
        </>
    );
}
