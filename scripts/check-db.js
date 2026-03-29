
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
    try {
        const count = await prisma.problem.count();
        console.log(`DATABASE_CHECK: Found ${count} problems.`);
        const first = await prisma.problem.findFirst();
        console.log(`DATABASE_CHECK: First problem title: ${first?.title}`);
    } catch (e) {
        console.error('DATABASE_CHECK_ERROR:', e);
    } finally {
        await prisma.$disconnect();
    }
}

check();
