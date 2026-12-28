import express from 'express';
import { sendMessage } from '../controllers/chatController.js';

const router = express.Router();

/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: Kirim pesan ke Asisten Virtual E-Lapor Polsek Prambanan
 *     tags: [Chatbot]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *                 example: Apa saja kategori laporan yang tersedia?
 *     responses:
 *       200:
 *         description: Balasan dari chatbot berhasil diterima
 *       400:
 *         description: Pesan kosong atau tidak valid
 */
router.post('/', sendMessage);

export default router;