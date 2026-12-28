/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Ambil semua kategori laporan (support ?search=)
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Daftar kategori berhasil diambil
 */

import { Router } from 'express';
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { authorize } from '../middlewares/roleMiddleware.js';

const router = Router();

router.get('/', getAllCategories);
router.get('/:id', getCategoryById);
router.post('/', authenticate, authorize('OFFICER'), createCategory);
router.put('/:id', authenticate, authorize('OFFICER'), updateCategory);
router.delete('/:id', authenticate, authorize('OFFICER'), deleteCategory);

export default router;