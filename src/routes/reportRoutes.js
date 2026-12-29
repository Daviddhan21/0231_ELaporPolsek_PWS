import { Router } from 'express';
import {
  getAllReports,
  getReportById,
  createReport,
  updateReport,
  deleteReport,
} from '../controllers/reportController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/reports:
 *   get:
 *     summary: Ambil daftar laporan (filter status, category_id, priority_level, search)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, PROCESSED, RESOLVED]
 *         description: Filter berdasarkan status laporan
 *       - in: query
 *         name: category_id
 *         schema:
 *           type: integer
 *         description: Filter berdasarkan ID kategori
 *       - in: query
 *         name: priority_level
 *         schema:
 *           type: string
 *         description: Filter berdasarkan tingkat prioritas
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Cari judul atau deskripsi laporan
 *     responses:
 *       200:
 *         description: Daftar laporan berhasil diambil
 *   post:
 *     summary: Buat laporan baru
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [category_id, title, description, latitude, longitude]
 *             properties:
 *               category_id:
 *                 type: integer
 *                 example: 1
 *               title:
 *                 type: string
 *                 example: Pencurian Helm di Parkiran
 *               description:
 *                 type: string
 *                 example: Kejadian sekitar pukul 20.00 WIB
 *               latitude:
 *                 type: number
 *                 example: -7.7542
 *               longitude:
 *                 type: number
 *                 example: 110.5003
 *     responses:
 *       201:
 *         description: Laporan berhasil dibuat
 */
router.get('/', getAllReports);
router.post('/', createReport);

/**
 * @swagger
 * /api/reports/{id}:
 *   get:
 *     summary: Ambil detail laporan berdasarkan ID
 *     tags: [Reports]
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
 *         description: Detail laporan ditemukan
 *   put:
 *     summary: Update data/status laporan
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 example: PROCESSED
 *     responses:
 *       200:
 *         description: Laporan berhasil diupdate
 *   delete:
 *     summary: Hapus laporan
 *     tags: [Reports]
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
 *         description: Laporan berhasil dihapus
 */
router.get('/:id', getReportById);
router.put('/:id', updateReport);
router.delete('/:id', deleteReport);

export default router;