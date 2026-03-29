import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient | null }

function createPrismaClient(): PrismaClient {
    return new PrismaClient({ log: [] });
}

export const prisma: PrismaClient = (
    globalForPrisma.prisma ?? createPrismaClient()
) as PrismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
