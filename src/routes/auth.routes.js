import { Router } from 'express';
import { loginUserController } from '../controllers/user.controller.js';

const router = Router();

router.post('/login', loginUserController);

export default router;
