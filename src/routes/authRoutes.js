import { Router } from 'express';
import {
  register,
  login,
  refreshToken,
  logout,
  getProfile,
} from '../controllers/authController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrasi user baru (PELAPOR atau OFFICER)
 *     tags: [Auth]
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 *
 * /api/auth/login:
 *   post:
 *     summary: Login untuk mendapatkan access token dan refresh token
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Login berhasil
 */
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, getProfile);

export default router;