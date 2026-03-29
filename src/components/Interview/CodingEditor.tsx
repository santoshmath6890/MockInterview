'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Lightbulb, CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './CodingEditor.module.css';

interface CodingEditorProps {
    initialCode?: string;
    language?: string;
    onRun?: (code: string) => void;
    onHint?: () => void;
}

export default function CodingEditor({ initialCode = '', language = 'javascript', onRun, onHint }: CodingEditorProps) {
    const [code, setCode] = useState(initialCode);
    const [output, setOutput] = useState<{ type: 'log' | 'error' | 'success', msg: string }[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.currentTarget.selectionStart;
            const end = e.currentTarget.selectionEnd;
            const newCode = code.substring(0, start) + '    ' + code.substring(end);
            setCode(newCode);
            // Re-set cursor position
            setTimeout(() => {
                if (textareaRef.current) {
                    textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
                }
            }, 0);
        }
    };

    const runCode = async () => {
        setIsRunning(true);
        setOutput([{ type: 'log', msg: 'Running code...' }]);
        
        try {
            // Simple mock execution wrapper
            const originalLog = console.log;
            const logs: string[] = [];
            console.log = (...args) => logs.push(args.join(' '));

            // Execute (Safety warning: this is a mock environment)
            // In a real app, this would be a secure worker or backend sandbox
            const result = eval(code);
            
            console.log = originalLog;
            
            const finalOutput: { type: 'log' | 'error' | 'success', msg: string }[] = logs.map(l => ({ type: 'log' as const, msg: l }));
            if (result !== undefined) {
                finalOutput.push({ type: 'success', msg: `Returned: ${JSON.stringify(result)}` });
            }
            
            setOutput(finalOutput.length > 0 ? finalOutput : [{ type: 'success', msg: 'Code executed successfully (no output)' }]);
            if (onRun) onRun(code);
        } catch (err: any) {
            setOutput([{ type: 'error', msg: err.message }]);
        } finally {
            setIsRunning(false);
        }
    };

    const resetCode = () => {
        if (confirm('Reset code to initial state?')) {
            setCode(initialCode);
            setOutput([]);
        }
    };

    return (
        <div className={styles.editorContainer}>
            <header className={styles.editorHeader}>
                <div className={styles.langBadge}>{language.toUpperCase()}</div>
                <div className={styles.actions}>
                    <button className={styles.hintBtn} onClick={onHint} title="Get a hint">
                        <Lightbulb size={16} /> Hint
                    </button>
                    <button className={styles.resetBtn} onClick={resetCode} title="Reset code">
                        <RotateCcw size={16} />
                    </button>
                    <button 
                        className={styles.runBtn} 
                        onClick={runCode} 
                        disabled={isRunning}
                    >
                        {isRunning ? '...' : <><Play size={16} /> Run</>}
                    </button>
                </div>
            </header>

            <div className={styles.editorBody}>
                <div className={styles.codeArea}>
                    <div className={styles.lineNumbers}>
                        {code.split('\n').map((_, i) => (
                            <span key={i}>{i + 1}</span>
                        ))}
                    </div>
                    <textarea
                        ref={textareaRef}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        onKeyDown={handleKeyDown}
                        spellCheck={false}
                        autoFocus
                    />
                </div>

                <div className={styles.outputPane}>
                    <div className={styles.outputHeader}>Output</div>
                    <div className={styles.outputContent}>
                        {output.length === 0 ? (
                            <span className={styles.placeholder}>Click 'Run' to see output...</span>
                        ) : (
                            output.map((o, i) => (
                                <div key={i} className={`${styles.outputLine} ${styles[o.type]}`}>
                                    {o.type === 'error' ? <AlertCircle size={12} /> : 
                                     o.type === 'success' ? <CheckCircle2 size={12} /> : null}
                                    {o.msg}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
