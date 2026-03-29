import React, { useState } from 'react';
import { X, Sparkles, Loader2, Target, Layers, Hash, Search } from 'lucide-react';
import styles from './QuizGeneratorModal.module.css';
import { useRouter } from 'next/navigation';

interface QuizGeneratorModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultCategory?: string;
}

const CATEGORIES = [
    'JavaScript', 'TypeScript', 'React', 'HTML', 'CSS', 'Python', 'Java', 'C', 'C++', 'SQL',
    'Node.js', 'Git', 'AWS', 'Docker', 'System Design', 'Data Structures', 'Networking',
    'Behavioral', 'General Programming', 'API', 'Cloud', 'Testing', 'Security'
];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export default function QuizGeneratorModal({ isOpen, onClose, defaultCategory }: QuizGeneratorModalProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [config, setConfig] = useState({
        category: defaultCategory || 'JavaScript',
        difficulty: 'Medium',
        count: 5
    });

    // Update config if defaultCategory changes
    React.useEffect(() => {
        if (defaultCategory) {
            setConfig(prev => ({ ...prev, category: defaultCategory }));
        }
    }, [defaultCategory]);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCategories = CATEGORIES.filter(cat => 
        cat.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/quiz/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config)
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to generate quiz');

            router.push(`/quiz/${data.quizId}`);
            onClose();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <header className={styles.header}>
                    <div className={styles.titleInfo}>
                        <div className={styles.iconCircle}>
                            <Sparkles size={20} className={styles.sparkle} />
                        </div>
                        <div>
                            <h2>AI Quiz Generator</h2>
                            <p>Generate high-quality MCQs in seconds</p>
                        </div>
                    </div>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={20} />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label>
                            <Target size={16} /> Select Category
                        </label>
                        <div className={styles.categorySearch}>
                            <Search size={14} className={styles.searchIconSmall} />
                            <input 
                                type="text" 
                                placeholder="Search all categories..." 
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className={styles.catSearchInput}
                            />
                        </div>
                        <div className={styles.categoryGrid}>
                            {filteredCategories.map(cat => (
                                <button
                                    key={cat}
                                    type="button"
                                    className={`${styles.catBox} ${config.category === cat ? styles.activeCat : ''}`}
                                    onClick={() => setConfig({ ...config, category: cat })}
                                >
                                    {cat}
                                </button>
                            ))}
                            {filteredCategories.length === 0 && (
                                <div className={styles.noResults}>No categories found</div>
                            )}
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label>
                                <Layers size={16} /> Difficulty
                            </label>
                            <div className={styles.difficultyPicker}>
                                {DIFFICULTIES.map(diff => (
                                    <button
                                        key={diff}
                                        type="button"
                                        className={`${styles.diffBtn} ${config.difficulty === diff ? styles.activeDiff : ''}`}
                                        onClick={() => setConfig({ ...config, difficulty: diff })}
                                    >
                                        {diff}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label>
                                <Hash size={16} /> Questions
                            </label>
                            <input 
                                type="number" 
                                min={3} 
                                max={20}
                                value={config.count}
                                onChange={e => setConfig({ ...config, count: parseInt(e.target.value) })}
                                required
                            />
                        </div>
                    </div>

                    {error && <div className={styles.error}>{error}</div>}

                    <div className={styles.footer}>
                        <button type="button" className={styles.cancelBtn} onClick={onClose}>
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className={styles.generateBtn}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className={styles.spinner} size={18} />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={18} />
                                    Generate Quiz
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
