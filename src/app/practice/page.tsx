
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Search, 
    Filter, 
    CheckCircle2, 
    ArrowRight, 
    ChevronRight,
    Star,
    LayoutGrid,
    Target,
    Activity,
    Code2,
    Database,
    Binary,
    Braces,
    Loader2
} from 'lucide-react';
import styles from './Practice.module.css';

interface Problem {
    id: string;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    category: string;
    tags: string[];
}

export default function ProblemListPage() {
    const [problems, setProblems] = useState<Problem[]>([]);
    const [loading, setLoading] = useState(true);
    const [difficulty, setDifficulty] = useState<string>('All');
    const [category, setCategory] = useState<string>('All');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProblems = async () => {
            setLoading(true);
            try {
                // Ensure category is passed if it's not 'All'. In your API route you may need to add category filtering.
                const categoryQuery = category !== 'All' ? `&category=${encodeURIComponent(category)}` : '';
                const res = await fetch(`/api/practice/problems?page=${page}&difficulty=${difficulty === 'All' ? '' : difficulty}&search=${search}${categoryQuery}`);
                const data = await res.json();
                
                if (data.error) setError(data.error);
                else {
                    const newProblems = data.problems || [];
                    if (page === 1) setProblems(newProblems);
                    else setProblems(prev => [...prev, ...newProblems]);
                    setHasMore(newProblems.length === 50); // Assumed page size
                    setError(null);
                }
            } catch (err: any) {
                console.error("Fetch error", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProblems();
    }, [page, difficulty, category, search]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        setPage(1); // Reset to first page
    };

    const handleDifficulty = (d: string) => {
        setDifficulty(d);
        setPage(1); // Reset to first page
    };

    const diffColor = (d: string) => d === 'Easy' ? '#10b981' : d === 'Medium' ? '#f59e0b' : '#ef4444';

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.hero}>
                    <h1 className="gradient-text">Coding Practice</h1>
                    <p>Master data structures and algorithms with AI-guided practice.</p>
                </div>

                <div className={styles.statsOverview}>
                    <div className={`${styles.statsCard} glass`}>
                        <div className={styles.sIcon}><Code2 size={24} /></div>
                        <div className={styles.sData}><label>Total Solved</label><span>45</span></div>
                    </div>
                    <div className={`${styles.statsCard} glass`}>
                        <div className={styles.sIcon}><Star size={24} /></div>
                        <div className={styles.sData}><label>Accuracy</label><span>82%</span></div>
                    </div>
                    <div className={`${styles.statsCard} glass`}>
                        <div className={styles.sIcon}><Activity size={24} /></div>
                        <div className={styles.sData}><label>Global Rank</label><span>#1,240</span></div>
                    </div>
                </div>
            </header>

            <section className={styles.controls}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '20px', flexWrap: 'wrap' }}>
                    <div className={`${styles.searchBox} glass`} style={{ flex: 1, minWidth: '300px', maxWidth: '500px' }}>
                        <Search size={18} />
                        <input 
                            placeholder="Search for a problem (e.g. 'Two Sum')" 
                            value={search}
                            onChange={handleSearch}
                        />
                    </div>
                    <div className={styles.filters} style={{ display: 'flex', gap: '8px' }}>
                        {['All', 'Easy', 'Medium', 'Hard'].map(d => (
                            <button 
                                key={d} 
                                className={`${styles.filterBtn} glass ${difficulty === d ? styles.active : ''}`}
                                onClick={() => handleDifficulty(d)}
                            >
                                {d}
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Topic Filter Row */}
                <div className={styles.filters} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {['All', 'Arrays', 'Strings', 'Searching Algorithms', 'Sorting Algorithms', 'Linked List', 'Stack', 'Queue', 'Hashing', 'Trees', 'Graphs', 'Dynamic Programming'].map(c => (
                        <button 
                            key={c} 
                            style={{ fontSize: '13px', padding: '8px 14px' }}
                            className={`${styles.filterBtn} ${category === c ? styles.active : 'glass'}`}
                            onClick={() => { setCategory(c); setPage(1); }}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </section>

            <div className={styles.listContainer}>
                <table className={styles.problemTable}>
                    <thead>
                        <tr>
                            <th>Status</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Difficulty</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {problems.map((prob, index) => (
                            <tr key={`${prob.id}-${index}`} className="animate-fade-in" style={{ animationDelay: `${index * 10}ms` }}>
                                <td><CheckCircle2 size={18} color="#10b981" /></td>
                                <td>
                                    <div className={styles.titleInfo}>
                                        <Link href={`/practice/${prob.id}`} className={styles.probLink}>{prob.title}</Link>
                                        <div className={styles.tags}>
                                            {prob.tags.slice(0, 2).map(t => <span key={t} className={styles.tagBadge}>{t}</span>)}
                                        </div>
                                    </div>
                                </td>
                                <td><span className={styles.category}><Database size={14} /> {prob.category}</span></td>
                                <td style={{ color: diffColor(prob.difficulty), fontWeight: 700 }}>{prob.difficulty}</td>
                                <td>
                                    <Link href={`/practice/${prob.id}`} className={styles.solveBtn}>
                                        Solve <ChevronRight size={14} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {error && (
                    <div className={styles.emptyState}>
                        <Activity size={48} color="#ef4444" />
                        <h3>Connection Error</h3>
                        <p>{error}</p>
                        <button onClick={() => setPage(1)} className="premium-btn">Try Again</button>
                    </div>
                )}

                {!loading && !error && problems.length === 0 && (
                    <div className={styles.emptyState}>
                        <Binary size={48} />
                        <h3>No problems found</h3>
                        <p>Try adjusting your filters or search terms.</p>
                        <button onClick={() => { setSearch(''); setDifficulty('All'); }} className="premium-btn">Clear All Filters</button>
                    </div>
                )}
                
                {hasMore && (
                    <div className={styles.loadMore}>
                        <button onClick={() => setPage(page + 1)} className="premium-btn">
                            {loading ? <Loader2 size={18} className="spin" /> : 'Load More Problems'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
