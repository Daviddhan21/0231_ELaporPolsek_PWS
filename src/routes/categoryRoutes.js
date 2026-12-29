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

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Ambil semua kategori laporan (support ?search=)
 *     tags: [Categories]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Cari nama kategori
 *     responses:
 *       200:
 *         description: Daftar kategori berhasil diambil
 *   post:
 *     summary: Tambah kategori baru (Khusus Officer)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [category_name]
 *             properties:
 *               category_name:
 *                 type: string
 *                 example: Gangguan Kamtibmas
 *     responses:
 *       201:
 *         description: Kategori berhasil ditambahkan
 */
router.get('/', getAllCategories);
router.post('/', authenticate, authorize('OFFICER'), createCategory);

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: Ambil detail kategori berdasarkan ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detail kategori ditemukan
 *   put:
 *     summary: Update kategori (Khusus Officer)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category_name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Kategori berhasil diupdate
 *   delete:
 *     summary: Hapus kategori (Khusus Officer)
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Kategori berhasil dihapus
 */
router.get('/:id', getCategoryById);
router.put('/:id', authenticate, authorize('OFFICER'), updateCategory);
router.delete('/:id', authenticate, authorize('OFFICER'), deleteCategory);

export default router;