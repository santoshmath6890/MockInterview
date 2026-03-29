import React, { useState } from 'react';
import { X, Sparkles, Loader2, Target, Layers, Search } from 'lucide-react';
import styles from './StudyPathGeneratorModal.module.css';

interface StudyPathGeneratorModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (path: any) => void;
}

const ROLES = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Engineer',
    'Web Developer',
    'Data Scientist',
    'DevOps Engineer',
    'UI/UX Designer'
];

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export default function StudyPathGeneratorModal({ isOpen, onClose, onSuccess }: StudyPathGeneratorModalProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [config, setConfig] = useState({
        role: 'Frontend Developer',
        difficulty: 'Intermediate'
    });
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRoles = ROLES.filter(role => 
        role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/study-paths/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config)
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to generate path');

            onSuccess(data);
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
                            <h2>Create Study Path</h2>
                            <p>Let AI build your personalized learning map</p>
                        </div>
                    </div>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={20} />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label>
                            <Target size={16} /> Select Target Role
                        </label>
                        <div className={styles.roleSearch}>
                            <Search size={14} className={styles.searchIconSmall} />
                            <input 
                                type="text" 
                                placeholder="Search roles..." 
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className={styles.roleSearchInput}
                            />
                        </div>
                        <div className={styles.roleGrid}>
                            {filteredRoles.map(role => (
                                <button
                                    key={role}
                                    type="button"
                                    className={`${styles.roleBox} ${config.role === role ? styles.activeRole : ''}`}
                                    onClick={() => setConfig({ ...config, role: role })}
                                >
                                    {role}
                                </button>
                            ))}
                            {filteredRoles.length === 0 && (
                                <div className={styles.noResults}>No roles found</div>
                            )}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label>
                            <Layers size={16} /> Proficiency Level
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
                                    Create Study Path
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
