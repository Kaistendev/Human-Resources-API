import { z } from 'zod';

export const createDepartmentSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name cannot exceed 255 characters'),
  description: z.string().max(1024, 'Description cannot exceed 1024 characters').optional(),
});

export const updateDepartmentSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name cannot exceed 255 characters').optional(),
  description: z.string().max(1024, 'Description cannot exceed 1024 characters').optional(),
});
