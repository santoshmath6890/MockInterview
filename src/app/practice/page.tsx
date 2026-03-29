'use client';

import React, { useState, useEffect } from 'react';
import { 
    Search, Plus, Filter, Users, LayoutGrid, 
    BookOpen, Loader2, RefreshCw 
} from 'lucide-react';
import styles from './Practice.module.css';
import StudyPathCard from '@/components/StudyPath/StudyPathCard';
import StudyPathGeneratorModal from '@/components/StudyPath/StudyPathGeneratorModal';

export default function StudyPathsPage() {
    const [paths, setPaths] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filters, setFilters] = useState({
        search: '',
        difficulty: 'All',
        role: 'All'
    });

    const fetchPaths = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await fetch(`/api/study-paths?${query}`);
            const data = await res.json();
            setPaths(data.paths || []);
        } catch (error) {
            console.error('Failed to fetch paths:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPaths();
    }, [filters.difficulty, filters.role]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchPaths();
    };

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.titleArea}>
                        <h1>Study Paths</h1>
                        <p>Explore structured learning paths to guide your interview preparation</p>
                    </div>
                    <button 
                        className={styles.createBtn}
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus size={18} /> Create Study Path
                    </button>
                </div>

                <div className={styles.toolbar}>
                    <form className={styles.searchWrapper} onSubmit={handleSearch}>
                        <Search className={styles.searchIcon} size={18} />
                        <input 
                            type="text" 
                            placeholder="Search study paths..." 
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                    </form>

                    <div className={styles.filters}>
                        <div className={styles.selectWrapper}>
                            <Filter size={16} className={styles.selectIcon} />
                            <select 
                                value={filters.difficulty}
                                onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                            >
                                <option value="All">All Intensities</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        <div className={styles.selectWrapper}>
                            <Users size={16} className={styles.selectIcon} />
                            <select 
                                value={filters.role}
                                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                            >
                                <option value="All">All Roles</option>
                                <option value="Frontend Developer">Frontend Developer</option>
                                <option value="Backend Developer">Backend Developer</option>
                                <option value="Full Stack Developer">Full Stack Developer</option>
                                <option value="Software Engineer">Software Engineer</option>
                                <option value="Web Developer">Web Developer</option>
                            </select>
                        </div>
                    </div>
                </div>
            </header>

            <main className={styles.main}>
                {loading ? (
                    <div className={styles.loadingState}>
                        <Loader2 className={styles.spinner} size={40} />
                        <p>Loading your study paths...</p>
                    </div>
                ) : paths.length === 0 ? (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>
                            <BookOpen size={48} />
                        </div>
                        <h2>No study paths found</h2>
                        <p>Try adjusting your filters or create a new personalized AI study path.</p>
                        <button 
                            className={styles.createBtn}
                            onClick={() => setIsModalOpen(true)}
                        >
                            <Plus size={18} /> Create Your First Path
                        </button>
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {paths.map(path => (
                            <StudyPathCard key={path.id} path={path} />
                        ))}
                    </div>
                )}
            </main>

            <StudyPathGeneratorModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)}
                onSuccess={(newPath) => {
                    setPaths([newPath, ...paths]);
                }}
            />
        </div>
    );
}
