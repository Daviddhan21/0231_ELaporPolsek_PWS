import { Router } from 'express';
import {
  getResponsesByReport,
  createResponse,
  updateResponse,
  deleteResponse,
} from '../controllers/responseController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { authorize } from '../middlewares/roleMiddleware.js';

const router = Router();

router.use(authenticate);

/**
 * @swagger
 * /api/responses/report/{report_id}:
 *   get:
 *     summary: Ambil semua tanggapan petugas untuk suatu laporan
 *     tags: [Responses]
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
 *         description: Daftar tanggapan berhasil diambil
 */
router.get('/report/:report_id', getResponsesByReport);

/**
 * @swagger
 * /api/responses:
 *   post:
 *     summary: Tambah tanggapan petugas (Khusus Officer)
 *     tags: [Responses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [report_id, message]
 *             properties:
 *               report_id:
 *                 type: integer
 *                 example: 1
 *               message:
 *                 type: string
 *                 example: Laporan diterima, petugas menuju lokasi.
 *               action_status:
 *                 type: string
 *                 example: PROCESSED
 *     responses:
 *       201:
 *         description: Tanggapan berhasil ditambahkan
 */
router.post('/', authorize('OFFICER'), createResponse);

/**
 * @swagger
 * /api/responses/{id}:
 *   put:
 *     summary: Update tanggapan petugas (Khusus Officer)
 *     tags: [Responses]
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
 *               message:
 *                 type: string
 *               action_status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tanggapan berhasil diupdate
 *   delete:
 *     summary: Hapus tanggapan petugas (Khusus Officer)
 *     tags: [Responses]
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
 *         description: Tanggapan berhasil dihapus
 */
router.put('/:id', authorize('OFFICER'), updateResponse);
router.delete('/:id', authorize('OFFICER'), deleteResponse);

export default router;