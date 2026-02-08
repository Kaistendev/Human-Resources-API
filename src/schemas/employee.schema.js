import { z } from 'zod';

const EmployeeStatusEnum = z.enum([
  'ACTIVE',
  'INACTIVE',
  'ON_LEAVE',
  'RESIGNED',
  'TERMINATED',
]);

export const createEmployeeSchema = z.object({
  dni: z.string().min(1, 'DNI is required').max(20, 'DNI cannot exceed 20 characters'),
  name: z.string().min(1, 'Name is required').max(255, 'Name cannot exceed 255 characters'),
  email: z.string().email('Invalid email format').min(1, 'Email is required').max(255, 'Email cannot exceed 255 characters'),
  phone: z.string().min(1, 'Phone is required').max(20, 'Phone cannot exceed 20 characters'),
  address: z.string().min(1, 'Address is required').max(255, 'Address cannot exceed 255 characters'),
  status: EmployeeStatusEnum.default('ACTIVE'),
  hireDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'hireDate must be in YYYY-MM-DD format'),
  departament_id: z.string().uuid('Invalid department ID format'),
  job_title_id: z.string().uuid('Invalid job title ID format'),
});

export const updateEmployeeSchema = z.object({
  dni: z.string().min(1, 'DNI is required').max(20, 'DNI cannot exceed 20 characters').optional(),
  name: z.string().min(1, 'Name is required').max(255, 'Name cannot exceed 255 characters').optional(),
  email: z.string().email('Invalid email format').min(1, 'Email is required').max(255, 'Email cannot exceed 255 characters').optional(),
  phone: z.string().min(1, 'Phone is required').max(20, 'Phone cannot exceed 20 characters').optional(),
  address: z.string().min(1, 'Address is required').max(255, 'Address cannot exceed 255 characters').optional(),
  status: EmployeeStatusEnum.optional(),
  hireDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'hireDate must be in YYYY-MM-DD format').optional(),
  departament_id: z.string().uuid('Invalid department ID format').optional(),
  job_title_id: z.string().uuid('Invalid job title ID format').optional(),
});
