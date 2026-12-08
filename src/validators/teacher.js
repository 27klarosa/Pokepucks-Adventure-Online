import { z } from 'zod';

export const teacherPlayerParamsSchema = z.object({
    userID: z.uuid(),
});

export const addSlammerSchema = z.object({
    slammerName: z.string().trim().min(1).max(64),
    _csrf: z.string().optional(),
});