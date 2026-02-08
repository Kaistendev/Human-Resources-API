import { Router } from 'express';
import {
  getAllEmployeesController,
  getEmployeeByIdController,
  createEmployeeController,
  updateEmployeeController,
  deleteEmployeeController,
  getEmployeeByDniController,
} from '../controllers/employee.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

router.post('/', authenticate, authorize(['ADMIN', 'MANAGER']), createEmployeeController);
router.get('/', authenticate, authorize(['ADMIN', 'MANAGER']), getAllEmployeesController);
router.get('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), getEmployeeByIdController);
router.put('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), updateEmployeeController);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteEmployeeController);
router.get('/dni/:dni', authenticate, authorize(['ADMIN', 'MANAGER']), getEmployeeByDniController);

export default router;
