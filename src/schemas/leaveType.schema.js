import { z } from 'zod';

export const createLeaveTypeSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name cannot exceed 255 characters'),
  is_paid: z.boolean().default(false),
  max_days: z.number().int().min(0, 'Max days cannot be negative').default(0),
});

export const updateLeaveTypeSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name cannot exceed 255 characters').optional(),
  is_paid: z.boolean().optional(),
  max_days: z.number().int().min(0, 'Max days cannot be negative').optional(),
});
