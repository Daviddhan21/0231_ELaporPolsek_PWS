import { Router } from 'express';
import {
  getCommentsByReport,
  createComment,
  updateComment,
  deleteComment,
} from '../controllers/commentController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/comments/report/{report_id}:
 *   get:
 *     summary: Ambil semua komentar pada suatu laporan
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: report_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Daftar komentar berhasil diambil
 */
router.get('/report/:report_id', getCommentsByReport);

/**
 * @swagger
 * /api/comments:
 *   post:
 *     summary: Tambah komentar pada laporan
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [report_id, comment_text]
 *             properties:
 *               report_id:
 *                 type: integer
 *                 example: 1
 *               comment_text:
 *                 type: string
 *                 example: Mohon segera ditindaklanjuti.
 *     responses:
 *       201:
 *         description: Komentar berhasil ditambahkan
 */
router.post('/', createComment);

/**
 * @swagger
 * /api/comments/{id}:
 *   put:
 *     summary: Update komentar
 *     tags: [Comments]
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
 *               comment_text:
 *                 type: string
 *     responses:
 *       200:
 *         description: Komentar berhasil diupdate
 *   delete:
 *     summary: Hapus komentar
 *     tags: [Comments]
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
 *         description: Komentar berhasil dihapus
 */
router.put('/:id', updateComment);
router.delete('/:id', deleteComment);

export default router;