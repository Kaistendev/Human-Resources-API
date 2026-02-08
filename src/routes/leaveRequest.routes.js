import { Router } from 'express';
import {
  getAllLeaveRequestsController,
  getLeaveRequestByIdController,
  createLeaveRequestController,
  updateLeaveRequestController,
  deleteLeaveRequestController,
  getLeaveRequestByEmployeeIdController,
} from '../controllers/leaveRequest.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

// Employees can create their own leave requests
router.post('/', authenticate, authorize(['ADMIN', 'MANAGER', 'EMPLOYEE']), createLeaveRequestController);

// Admin/Manager can view all leave requests
router.get('/', authenticate, authorize(['ADMIN', 'MANAGER']), getAllLeaveRequestsController);

// Admin/Manager can view any leave request, Employee can view their own
router.get('/:id', authenticate, authorize(['ADMIN', 'MANAGER', 'EMPLOYEE']), getLeaveRequestByIdController);

// Admin/Manager can update any leave request, Employee can update their own pending request
router.put('/:id', authenticate, authorize(['ADMIN', 'MANAGER', 'EMPLOYEE']), updateLeaveRequestController);

// Admin/Manager can delete any leave request, Employee can delete their own pending request
router.delete('/:id', authenticate, authorize(['ADMIN', 'MANAGER', 'EMPLOYEE']), deleteLeaveRequestController);

// Admin/Manager can view leave requests for any employee, Employee can view their own
router.get('/employee/:employee_id', authenticate, authorize(['ADMIN', 'MANAGER', 'EMPLOYEE']), getLeaveRequestByEmployeeIdController);

export default router;
