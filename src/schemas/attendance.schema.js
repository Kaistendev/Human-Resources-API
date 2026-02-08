import { z } from 'zod';

const AttendanceStatusEnum = z.enum(['PRESENT', 'ABSENT', 'LATE', 'EARLY']);

export const createAttendanceSchema = z.object({
  employee_id: z.string().uuid('Invalid employee ID format'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be in YYYY-MM-DD format'),
  checkIn: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, 'checkIn must be in HH:MM:SS format'),
  checkOut: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, 'checkOut must be in HH:MM:SS format'),
  status: AttendanceStatusEnum.default('PRESENT'),
});

export const updateAttendanceSchema = z.object({
  employee_id: z.string().uuid('Invalid employee ID format').optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be in YYYY-MM-DD format').optional(),
  checkIn: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, 'checkIn must be in HH:MM:SS format').optional(),
  checkOut: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, 'checkOut must be in HH:MM:SS format').optional(),
  status: AttendanceStatusEnum.optional(),
});
