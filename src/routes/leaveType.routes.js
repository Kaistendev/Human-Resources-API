import { Router } from 'express';
import {
  getAllLeaveTypesController,
  getLeaveTypeByIdController,
  createLeaveTypeController,
  updateLeaveTypeController,
  deleteLeaveTypeController,
  getLeaveTypeByNameController,
} from '../controllers/leaveType.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

router.post('/', authenticate, authorize(['ADMIN']), createLeaveTypeController);
router.get('/', authenticate, authorize(['ADMIN', 'MANAGER']), getAllLeaveTypesController);
router.get('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), getLeaveTypeByIdController);
router.put('/:id', authenticate, authorize(['ADMIN']), updateLeaveTypeController);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteLeaveTypeController);
router.get('/name/:name', authenticate, authorize(['ADMIN', 'MANAGER']), getLeaveTypeByNameController);

export default router;
