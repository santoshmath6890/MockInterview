
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
    ChevronLeft, 
    Play, 
    Send, 
    Settings, 
    Code, 
    FileText, 
    MessageSquare, 
    Lightbulb, 
    Sparkles,
    CheckCircle2,
    XCircle,
    Info,
    Activity,
    RotateCcw,
    Loader2,
    Clock,
    MemoryStick
} from 'lucide-react';
import styles from './Workspace.module.css';

interface Hint {
    level: number;
    text: string;
    isLocked: boolean;
}

export default function Workspace() {
    const { id } = useParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'description' | 'editorial' | 'submissions' | 'solutions'>('description');
    const [activeLang, setActiveLang] = useState('javascript');
    const [code, setCode] = useState('// Your code here...');
    const [isRunning, setIsRunning] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [hints, setHints] = useState<Hint[]>([
        { level: 1, text: '', isLocked: true },
        { level: 2, text: '', isLocked: true },
        { level: 3, text: '', isLocked: true }
    ]);
    const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);

    const handleRun = async () => {
        setIsRunning(true);
        setResult(null);
        try {
            const res = await fetch('/api/practice/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problemId: id, code, language: activeLang, isRunOnly: true })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            setResult({ error: "Execution failed" });
        } finally {
            setIsRunning(false);
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        setResult(null);
        try {
            const res = await fetch('/api/practice/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problemId: id, code, language: activeLang, isRunOnly: false })
            });
            const data = await res.json();
            setResult(data);
        } catch (e) {
            setResult({ error: "Submission failed" });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGetHint = async (level: number) => {
        try {
            const res = await fetch('/api/practice/ai/hint', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problemId: id, hintLevel: level, code })
            });
            const data = await res.json();
            setHints(prev => prev.map(h => h.level === level ? { ...h, text: data.hint, isLocked: false } : h));
        } catch {}
    };

    const handleAiReview = async () => {
        try {
             const res = await fetch('/api/practice/ai/review', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problemId: id, code })
            });
            const data = await res.json();
            setAiSuggestions(data.suggestions);
        } catch {}
    };

    return (
        <div className={styles.container}>
            {/* TOP BAR */}
            <header className={styles.topBar}>
                <div className={styles.left}>
                    <button onClick={() => router.push('/practice')} className={styles.backBtn}><ChevronLeft size={18} /></button>
                    <h3>Two Sum</h3>
                    <div className={styles.diffBadge} style={{color: '#10b981'}}>Easy</div>
                </div>
                <div className={styles.center}>
                    <div className={styles.langWrapper}>
                        <Code size={14} className={styles.langIcon} />
                        <select className={styles.langSelect} value={activeLang} onChange={(e) => setActiveLang(e.target.value)}>
                            <option value="cpp">C++</option>
                            <option value="java">Java</option>
                            <option value="python">Python3</option>
                            <option value="mysql">MySQL</option>
                            <option value="c">C</option>
                            <option value="csharp">C#</option>
                            <option value="javascript">JavaScript</option>
                            <option value="typescript">TypeScript</option>
                            <option value="php">PHP</option>
                            <option value="swift">Swift</option>
                            <option value="kotlin">Kotlin</option>
                            <option value="dart">Dart</option>
                            <option value="go">Go</option>
                            <option value="ruby">Ruby</option>
                            <option value="scala">Scala</option>
                            <option value="rust">Rust</option>
                            <option value="erlang">Erlang</option>
                            <option value="elixir">Elixir</option>
                        </select>
                    </div>
                </div>
                <div className={styles.right}>
                    <button className={styles.aiReviewBtn} onClick={handleAiReview}><Sparkles size={16} /> AI Review</button>
                    <button className={styles.settingsBtn}><Settings size={18} /></button>
                </div>
            </header>

            {/* SPLIT PANELS */}
            <div className={styles.workspace}>
                {/* LEFT: INFO */}
                <div className={`${styles.infoPanel} glass`}>
                    <nav className={styles.tabs}>
                        <button className={activeTab === 'description' ? styles.activeTab : ''} onClick={() => setActiveTab('description')}><FileText size={16} /> Description</button>
                        <button className={activeTab === 'solutions' ? styles.activeTab : ''} onClick={() => setActiveTab('solutions')}><Lightbulb size={16} /> Solutions</button>
                        <button className={activeTab === 'editorial' ? styles.activeTab : ''} onClick={() => setActiveTab('editorial')}><Code size={16} /> Editorial</button>
                        <button className={activeTab === 'submissions' ? styles.activeTab : ''} onClick={() => setActiveTab('submissions')}><RotateCcw size={16} /> Submissions</button>
                    </nav>

                    <div className={styles.tabContent}>
                        {activeTab === 'description' && (
                            <div className={styles.description}>
                                <h1>Two Sum</h1>
                                <p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.</p>
                                <p>You may assume that each input would have exactly one solution, and you may not use the same element twice.</p>
                                
                                <h4>Example 1:</h4>
                                <div className={styles.example}>
                                    <pre>
                                        Input: nums = [2,7,11,15], target = 9
                                        Output: [0,1]
                                        Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
                                    </pre>
                                </div>

                                <h4>Constraints:</h4>
                                <ul className={styles.constraintsList}>
                                    <li><code>2 &lt;= nums.length &lt;= 10^4</code></li>
                                    <li><code>-10^9 &lt;= nums[i] &lt;= 10^9</code></li>
                                    <li><code>-10^9 &lt;= target &lt;= 10^9</code></li>
                                    <li>Only one valid answer exists.</li>
                                </ul>

                                <div className={styles.hintsSection}>
                                    <h4>Progressive Hints</h4>
                                    {hints.map((h, i) => (
                                        <div key={i} className={styles.hintBox}>
                                            {h.isLocked ? (
                                                <button className={styles.unlockBtn} onClick={() => handleGetHint(h.level)}><Lightbulb size={12} /> Unlock Hint {h.level}</button>
                                            ) : (
                                                <p className={styles.hintText}><strong>Hint {h.level}:</strong> {h.text}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'solutions' && (
                            <div className={styles.solutions}>
                                <div className={styles.solHeader}>
                                    <h1>Two Sum - Solutions</h1>
                                    <div className={styles.langTabs}>
                                        {['cpp', 'java', 'python', 'javascript', 'c'].map(l => (
                                            <button 
                                                key={l} 
                                                className={activeLang === l ? styles.activeSolLang : ''}
                                                onClick={() => setActiveLang(l)}
                                            >
                                                {l.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className={styles.solContent}>
                                    <h3>Approach 1: One-pass Hash Table</h3>
                                    <p>We can use a hash set to store the elements we've seen so far. For each element x, we check if target - x is in the set.</p>
                                    
                                    <div className={styles.codeBlock}>
                                        <div className={styles.cbHeader}>
                                            <span>{activeLang}</span>
                                            <button>Copy</button>
                                        </div>
                                        <pre>
                                            {activeLang === 'python' ? `
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        prevMap = {} # val : index
        for i, n in enumerate(nums):
            diff = target - n
            if diff in prevMap:
                return [prevMap[diff], i]
            prevMap[n] = i
                                            ` : activeLang === 'javascript' || activeLang === 'typescript' ? `
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        }
        map.set(nums[i], i);
    }
};
                                            ` : activeLang === 'cpp' ? `
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> prevMap;
        for (int i = 0; i < nums.size(); i++) {
            int diff = target - nums[i];
            if (prevMap.find(diff) != prevMap.end()) {
                return {prevMap[diff], i};
            }
            prevMap[nums[i]] = i;
        }
        return {};
    }
};
                                            ` : activeLang === 'java' ? `
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> prevMap = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (prevMap.containsKey(diff)) {
                return new int[] { prevMap.get(diff), i };
            }
            prevMap.put(nums[i], i);
        }
        return new int[] {};
    }
}
                                            ` : activeLang === 'c' ? `
/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                int* ret = malloc(sizeof(int) * 2);
                ret[0] = i;
                ret[1] = j;
                *returnSize = 2;
                return ret;
            }
        }
    }
    *returnSize = 0;
    return NULL;
}
                                            ` : `// Solution for ${activeLang} logic here...\n// Master the logic in your preferred language!`}
                                        </pre>
                                    </div>

                                    <div className={styles.complexity}>
                                        <div>Time Complexity: <strong>O(n)</strong></div>
                                        <div>Space Complexity: <strong>O(n)</strong></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT: EDITOR + OUTPUT */}
                <div className={styles.editorPanel}>
                    <div className={`${styles.codeArea} glass`}>
                        <div className={styles.editorHeader}>
                            <span>Editor</span>
                            <div className={styles.aiStatus}><Activity size={12} /> Monitoring Optimization...</div>
                        </div>
                        <textarea 
                            className={styles.editorInput}
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            spellCheck={false}
                        />
                        
                        {aiSuggestions.length > 0 && (
                            <div className={`${styles.aiOverlay} animate-fade-in`}>
                                <div className={styles.aiOverlayHead}>
                                    <span><Sparkles size={14} /> AI Real-time Review</span>
                                    <button onClick={() => setAiSuggestions([])}>×</button>
                                </div>
                                <div className={styles.aiList}>
                                    {aiSuggestions.map((s, i) => (
                                        <div key={i} className={styles.aiItem}>
                                            <strong>{s.category}:</strong> {s.text}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className={`${styles.outputArea} glass`}>
                        <div className={styles.outputTabs}>
                            <button className={styles.activeOutTab}><Info size={14} /> Test Result</button>
                            <button><MessageSquare size={14} /> Debugger</button>
                        </div>
                        
                        <div className={styles.outputContent}>
                            {!result && !isRunning && !isSubmitting && <p className={styles.placeholderText}>Run your code to see the output here.</p>}
                            {(isRunning || isSubmitting) && (
                                <div className={styles.loader}>
                                    <Loader2 className={styles.spin} size={32} />
                                    <p>{isRunning ? "Running tests..." : "Submitting to judge..."}</p>
                                </div>
                            )}
                            {result && (
                                <div className={styles.resultDetails}>
                                    <h2 className={result.status === 'Passed' ? styles.successText : styles.failText}>
                                        {result.status === 'Passed' ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                                        {result.status}
                                    </h2>
                                    <div className={styles.metrics}>
                                        <div className={styles.m}><Clock size={14} /> <span>Runtime: <strong>{result.runtime} ms</strong></span></div>
                                        <div className={styles.m}><MemoryStick size={14} /> <span>Memory: <strong>{result.memory} MB</strong></span></div>
                                    </div>
                                    <pre className={styles.rawOutput}>{result.output}</pre>
                                </div>
                            )}
                        </div>

                        <div className={styles.actionRow}>
                            <button className={styles.consoleBtn}>Console</button>
                            <div className={styles.mainBtns}>
                                <button className={styles.runBtn} onClick={handleRun} disabled={isRunning || isSubmitting}><Play size={14} /> Run Code</button>
                                <button className={styles.submitBtn} onClick={handleSubmit} disabled={isRunning || isSubmitting}><Send size={14} /> Submit</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
