import { Router } from 'express';
import {
  getAllDepartmentsController,
  getDepartmentByIdController,
  createDepartmentController,
  updateDepartmentController,
  deleteDepartmentController,
} from '../controllers/department.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

router.post('/', authenticate, authorize(['ADMIN']), createDepartmentController);
router.get('/', authenticate, authorize(['ADMIN', 'MANAGER']), getAllDepartmentsController); // Managers might need to view departments
router.get('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), getDepartmentByIdController); // Managers might need to view departments
router.put('/:id', authenticate, authorize(['ADMIN']), updateDepartmentController);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteDepartmentController);

export default router;
