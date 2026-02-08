import { Router } from 'express';
import {
  getAllAttendancesController,
  getAttendanceByIdController,
  createAttendanceController,
  updateAttendanceController,
  deleteAttendanceController,
  getAttendanceByEmployeeIdController,
} from '../controllers/attendance.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

router.post('/', authenticate, authorize(['ADMIN', 'MANAGER']), createAttendanceController);
router.get('/', authenticate, authorize(['ADMIN', 'MANAGER']), getAllAttendancesController);
router.get('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), getAttendanceByIdController);
router.put('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), updateAttendanceController);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteAttendanceController);
router.get('/employee/:employee_id', authenticate, authorize(['ADMIN', 'MANAGER']), getAttendanceByEmployeeIdController);

export default router;
