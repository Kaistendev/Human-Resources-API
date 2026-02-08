import { Router } from 'express';
import {
  getAllContractsController,
  getContractByIdController,
  createContractController,
  updateContractController,
  deleteContractController,
} from '../controllers/contract.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();

router.post('/', authenticate, authorize(['ADMIN', 'MANAGER']), createContractController);
router.get('/', authenticate, authorize(['ADMIN', 'MANAGER']), getAllContractsController);
router.get('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), getContractByIdController);
router.put('/:id', authenticate, authorize(['ADMIN', 'MANAGER']), updateContractController);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteContractController);

export default router;
