import React from 'react';
import { Clock, Layers, ChevronRight, BookOpen } from 'lucide-react';
import styles from './StudyPathCard.module.css';

interface StudyModule {
    title: string;
    duration: string;
}

interface StudyPathCardProps {
    path: {
        id: string;
        title: string;
        description: string;
        role: string;
        difficulty: string;
        duration: string;
        tags: string[];
        modules: any; // Type-cast later
    };
}

export default function StudyPathCard({ path }: StudyPathCardProps) {
    const modules: StudyModule[] = path.modules as StudyModule[] || [];

    return (
        <div className={styles.card}>
            <div className={styles.content}>
                <h3 className={styles.title}>{path.title}</h3>
                <p className={styles.description}>{path.description}</p>

                <div className={styles.meta}>
                    <div className={styles.metaItem}>
                        <Clock size={14} />
                        <span>{path.duration}</span>
                    </div>
                    <div className={styles.metaItem}>
                        <Layers size={14} />
                        <span className={`${styles.diffBadge} ${styles[`diff${path.difficulty}`]}`}>
                            {path.difficulty}
                        </span>
                    </div>
                </div>

                <div className={styles.moduleSection}>
                    <p className={styles.moduleLabel}>Learning modules:</p>
                    <ul className={styles.moduleList}>
                        {modules.slice(0, 3).map((m, i) => (
                            <li key={i} className={styles.moduleItem}>
                                <span className={styles.moduleTitle}>{m.title}</span>
                                <span className={styles.moduleDuration}>{m.duration}</span>
                            </li>
                        ))}
                        {modules.length > 3 && (
                            <li className={styles.moreModules}>
                                +{modules.length - 3} more modules
                            </li>
                        )}
                    </ul>
                </div>

                <div className={styles.tags}>
                    {path.tags.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>
            </div>

            <button className={styles.viewBtn}>
                View Path <ChevronRight size={16} />
            </button>
        </div>
    );
}
