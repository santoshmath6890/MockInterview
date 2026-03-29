const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const topics = [
    { name: 'Arrays', target: 65 },
    { name: 'Strings', target: 45 },
    { name: 'Recursion & Backtracking', target: 20 },
    { name: 'Searching Algorithms', target: 25 },
    { name: 'Sorting Algorithms', target: 25 },
    { name: 'Linked List', target: 30 },
    { name: 'Stack', target: 25 },
    { name: 'Queue', target: 20 },
    { name: 'Hashing', target: 30 },
    { name: 'Trees', target: 50 },
    { name: 'Heaps / Priority Queue', target: 20 },
    { name: 'Graphs', target: 50 },
    { name: 'Dynamic Programming', target: 50 },
    { name: 'Greedy Algorithms', target: 25 },
    { name: 'Bit Manipulation', target: 20 },
    { name: 'Tries', target: 15 },
    { name: 'Sliding Window & Two Pointer', target: 25 },
    { name: 'Advanced Algorithms', target: 20 }
];

const difficulties = ['Easy', 'Medium', 'Hard'];
const companies = ['Amazon', 'Google', 'Microsoft', 'Meta', 'Apple', 'NetApp', 'TCS', 'Infosys', 'Wipro'];

// Distinct Fundamental engineering problems to explicitly include
const fundamentalProblems = [
    { title: "Binary Search Implementation", cat: "Searching Algorithms", diff: "Easy", desc: "Implement Binary Search to find an element in a sorted array." },
    { title: "Linear Search Implementation", cat: "Searching Algorithms", diff: "Easy", desc: "Implement Linear Search to find an element in an array." },
    { title: "Bubble Sort Implementation", cat: "Sorting Algorithms", diff: "Easy", desc: "Implement Bubble Sort algorithm." },
    { title: "Selection Sort Implementation", cat: "Sorting Algorithms", diff: "Easy", desc: "Implement Selection Sort algorithm." },
    { title: "Insertion Sort Implementation", cat: "Sorting Algorithms", diff: "Easy", desc: "Implement Insertion Sort algorithm." },
    { title: "Merge Sort Implementation", cat: "Sorting Algorithms", diff: "Medium", desc: "Implement Merge Sort algorithm using divide and conquer." },
    { title: "Quick Sort Implementation", cat: "Sorting Algorithms", diff: "Medium", desc: "Implement Quick Sort algorithm using partitioning." },
    { title: "Stack Operations using Array", cat: "Stack", diff: "Easy", desc: "Implement a Stack data structure using an array with push, pop, and peek operations." },
    { title: "Queue Operations using Array", cat: "Queue", diff: "Easy", desc: "Implement a Queue data structure using an array with enqueue and dequeue operations." },
    { title: "Circular Queue Implementation", cat: "Queue", diff: "Medium", desc: "Implement a Circular Queue." },
    { title: "Singly Linked List Operations", cat: "Linked List", diff: "Medium", desc: "Implement insert, delete, and display operations on a Singly Linked List." },
    { title: "Doubly Linked List Operations", cat: "Linked List", diff: "Medium", desc: "Implement operations on a Doubly Linked List." },
    { title: "Binary Tree Traversals (Inorder, Preorder, Postorder)", cat: "Trees", diff: "Easy", desc: "Implement recursive tree traversals." },
    { title: "Binary Search Tree (BST) Operations", cat: "Trees", diff: "Medium", desc: "Implement insert, delete, and search in a BST." },
    { title: "Graph BFS Traversal", cat: "Graphs", diff: "Medium", desc: "Implement Breadth First Search for a given graph." },
    { title: "Graph DFS Traversal", cat: "Graphs", diff: "Medium", desc: "Implement Depth First Search for a given graph." },
    { title: "Dijkstra's Shortest Path", cat: "Graphs", diff: "Hard", desc: "Find the shortest path from a source vertex using Dijkstra's algorithm." }
];

async function main() {
    console.log('Clearing existing practice problems...');
    await prisma.problem.deleteMany({});

    console.log('Seeding Comprehensive Coding Practice System...');
    
    let totalSeeded = 0;

    // 1. Seed special formal exact questions
    for (const sp of fundamentalProblems) {
        if (totalSeeded >= 50) break;
        await createProblem(sp.title, sp.cat, sp.diff, sp.desc, ['Coding Practice', 'Fundamental']);
        totalSeeded++;
    }

    // 2. Procedurally generate the rest to meet the 50 goal
    for (const topic of topics) {
        if (totalSeeded >= 50) break;
        
        // Calculate how many more we need for this topic
        const currentInTopic = fundamentalProblems.filter(v => v.cat === topic.name).length;
        const required = topic.target - currentInTopic;

        for (let i = 0; i < required; i++) {
            if (totalSeeded >= 50) break;
            
            const diff = difficulties[Math.floor(Math.random() * difficulties.length)];
            const company = companies[Math.floor(Math.random() * companies.length)];
            
            await createProblem(
                `${company} Interview: ${topic.name} Challenge #${i + 1}`,
                topic.name,
                diff,
                `This is a ${diff.toLowerCase()} level algorithmic challenge commonly asked in ${company} interviews regarding ${topic.name}. \n\n### Problem Statement\nGiven a set of specific inputs, write an optimal algorithm to solve the problem while adhering to strict time and space complexities.`,
                [company, 'Interview Prep']
            );
            totalSeeded++;
            
            if (totalSeeded % 10 === 0) console.log(`Seeded ${totalSeeded} problems...`);
        }
    }

    console.log(`Database seeding complete! Perfectly seeded ${totalSeeded} structured problems.`);
}

async function createProblem(title, category, difficulty, description, extraTags = []) {
    return prisma.problem.create({
        data: {
            title,
            difficulty,
            category,
            tags: [category, ...extraTags],
            description: description,
            constraints: ['Algorithm must be optimal', 'Time limit: 1.5s', 'Memory limit: 256MB'],
            inputFormat: 'Standard Input',
            outputFormat: 'Standard Output',
            examples: [
                { input: 'Example Input', output: 'Example Output', explanation: 'Explanation goes here.' }
            ],
            hints: [
                'Think about the time complexity.',
                'Can you optimize this using extra space?',
                'Consider edge cases like empty inputs.'
            ],
            testCases: [
                { input: 'test1', expectedOutput: 'result1' }
            ]
        }
    });
}

main()
    .catch(e => {
        console.error("Error during seeding:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
