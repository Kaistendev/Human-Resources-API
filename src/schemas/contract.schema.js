import { z } from 'zod';

const ContractStatusEnum = z.enum(['ACTIVE', 'INACTIVE']);

export const createContractSchema = z.object({
  employee_id: z.string().uuid('Invalid employee ID format'),
  contract_type_id: z.string().uuid('Invalid contract type ID format'),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'start_date must be in YYYY-MM-DD format'),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'end_date must be in YYYY-MM-DD format'),
  salary: z.preprocess(
    (a) => parseFloat(a),
    z.number().positive('Salary must be a positive number')
  ),
  status: ContractStatusEnum.default('ACTIVE'),
});

export const updateContractSchema = z.object({
  employee_id: z.string().uuid('Invalid employee ID format').optional(),
  contract_type_id: z.string().uuid('Invalid contract type ID format').optional(),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'start_date must be in YYYY-MM-DD format').optional(),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'end_date must be in YYYY-MM-DD format').optional(),
  salary: z.preprocess(
    (a) => parseFloat(a),
    z.number().positive('Salary must be a positive number')
  ).optional(),
  status: ContractStatusEnum.optional(),
});
