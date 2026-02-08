import { Router } from 'express';
import {
  createUserController,
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from '../controllers/user.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

router.post('/', authenticate, authorize(['ADMIN']), createUserController);
router.get('/', authenticate, authorize(['ADMIN']), getAllUsersController);
router.get('/:id', authenticate, authorize(['ADMIN']), getUserByIdController);
router.put('/:id', authenticate, authorize(['ADMIN']), updateUserController);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteUserController);

export default router;
