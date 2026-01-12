import { Router } from 'express';
import { getLogin, getRegister, register, login, logout } from '../controllers/authController.js';

const router = Router();

router.get('/login', getLogin);
router.get('/register', getRegister);
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

export default router;
