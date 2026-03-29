
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const diffs = ['Easy', 'Medium', 'Hard'];
const cats = ['Array', 'Dynamic Programming', 'Graph', 'String', 'Heap', 'Tree', 'Backtracking', 'Greedy', 'Hash Table'];

async function main() {
    console.log('Clearing existing problems...');
    await prisma.problem.deleteMany({});

    console.log('Seeding 200 coding problems...');
    
    for (let i = 1; i <= 200; i++) {
        const diff = diffs[Math.floor(Math.random() * diffs.length)];
        const cat = cats[Math.floor(Math.random() * cats.length)];
        
        await prisma.problem.create({
            data: {
                title: `Problem ${i}: ${cat} Mastery Challenge`,
                difficulty: diff,
                category: cat,
                tags: [cat, 'Algorithm', 'Coding'],
                description: `This is a comprehensive algorithmic challenge focusing on ${cat}. \n\n### Task\nGiven a set of constraints, design an efficient solution that solves the problem in optimal time complexity. \n\n### Examples\n- Input: ...\n- Output: ...`,
                constraints: ['n <= 10^5', 'Time limit: 1s', 'Memory limit: 256MB'],
                inputFormat: 'A list of integers and a target value.',
                outputFormat: 'Result of the operation.',
                examples: [
                    { input: 'nums = [1,2,3], target = 5', output: 'true', explanation: 'Example case explanation here.' }
                ],
                hints: [
                    'Try focusing on the constraints first.',
                    `Think about a ${diff === 'Hard' ? 'linear' : 'quadratic'} approach.`
                ],
                testCases: [
                    { input: 'example', expectedOutput: 'result' }
                ]
            }
        });
        if (i % 50 === 0) console.log(`Seeded ${i} problems...`);
    }

    console.log('Database seeding complete.');
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
