import prisma from '@/server/db';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: typeof PrismaClient };

if (process.env.NODE_ENV === 'production') globalForPrisma.prisma = prisma

export default prisma