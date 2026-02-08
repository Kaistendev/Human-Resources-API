import { z } from 'zod';

const LeaveRequestStatusEnum = z.enum(['PENDING', 'APPROVED', 'REJECTED']);

export const createLeaveRequestSchema = z.object({
  employee_id: z.string().uuid('Invalid employee ID format'),
  leave_type_id: z.string().uuid('Invalid leave type ID format'),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'start_date must be in YYYY-MM-DD format'),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'end_date must be in YYYY-MM-DD format'),
  reason: z.string().min(1, 'Reason is required').max(1024, 'Reason cannot exceed 1024 characters'),
  status: LeaveRequestStatusEnum.default('PENDING'),
  approved_by: z.string().uuid('Invalid approved_by ID format'),
});

export const updateLeaveRequestSchema = z.object({
  employee_id: z.string().uuid('Invalid employee ID format').optional(),
  leave_type_id: z.string().uuid('Invalid leave type ID format').optional(),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'start_date must be in YYYY-MM-DD format').optional(),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'end_date must be in YYYY-MM-DD format').optional(),
  reason: z.string().min(1, 'Reason is required').max(1024, 'Reason cannot exceed 1024 characters').optional(),
  status: LeaveRequestStatusEnum.optional(),
  approved_by: z.string().uuid('Invalid approved_by ID format').optional(),
});
