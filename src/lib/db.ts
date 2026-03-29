import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient | null }

function createPrismaClient(): PrismaClient | null {
    try {
        return new PrismaClient({ log: [] });
    } catch (e) {
        console.warn("PrismaClient could not be initialized. Running in no-DB mode.", e);
        return null;
    }
}

export const prisma: PrismaClient = (
    globalForPrisma.prisma ?? createPrismaClient()
) as PrismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
