'use server'

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getUsers() {
    try {
        const users = await prisma.user.findMany({
            include: {
                posts: true,
                _count: {
                    select: { comments: true, posts: true },
                }
            },
            orderedBy: {
                createdAt: 'desc'
            }
        });
        return users;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw new Error('Failed to fetch users');
    }
}