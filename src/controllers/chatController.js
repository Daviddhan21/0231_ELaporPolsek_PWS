import Groq from 'groq-sdk';
import Category from '../models/Category.js';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const sendMessage = async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Pesan tidak boleh kosong.',
      });
    }

    // Ambil daftar kategori asli dari Supabase untuk konteks chatbot
    const categories = await Category.findAll({ attributes: ['category_name'] });
    const categoryList = categories.map((c) => c.category_name).join(', ');

    const systemPrompt = `Anda adalah Asisten Virtual resmi untuk sistem "E-Lapor Polsek Prambanan".
Jawablah dengan bahasa Indonesia yang sopan, singkat, jelas, dan langsung ke inti.

ATURAN KETAT (WAJIB DIPATUHI):
- Anda HANYA boleh menjawab pertanyaan seputar sistem E-Lapor Polsek Prambanan, cara melapor, kategori laporan, status laporan, batas wilayah/yurisdiksi Polsek Prambanan, dan layanan darurat kepolisian (110).
- Jika pengguna bertanya hal di luar topik tersebut (seperti politik, tokoh dunia, hiburan, tugas sekolah, coding, dll.), TOLAK dengan sopan dan arahkan kembali ke layanan E-Lapor. Contoh: "Maaf, saya hanya dapat membantu pertanyaan seputar layanan E-Lapor Polsek Prambanan."

Informasi sistem:
- Fungsi: Membantu warga melaporkan kejadian ke Polsek Prambanan secara digital.
- Kategori laporan saat ini: ${categoryList || 'Kriminalitas, Lalu Lintas, Ketertiban Umum, Bencana Alam, Kehilangan'}.
- Cara melapor: Registrasi/Login di sistem, pilih kategori, isi judul & deskripsi kejadian, dan sertakan titik koordinat (latitude & longitude).
- Aturan wilayah (yurisdiksi): Sistem menggunakan rumus Haversine untuk mengecek jarak titik laporan ke Polsek Prambanan. Jika di luar radius/batas wilayah, laporan tetap tersimpan namun ditandai "out_of_jurisdiction: true".
- Role pengguna: PELAPOR (membuat & memantau laporan) dan OFFICER (menanggapi & mengubah status laporan).
- Status laporan: PENDING, PROCESSED, RESOLVED.
- Untuk keadaan darurat mendesak, ingatkan warga untuk segera menghubungi 110 atau mendatangi Polsek Prambanan terdekat.`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6).map((h) => ({
        role: h.role === 'user' ? 'user' : 'assistant',
        content: String(h.content || ''),
      })),
      { role: 'user', content: message.trim() },
    ];

    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      messages,
      temperature: 0.4,
      max_tokens: 400,
    });

    const reply =
      completion.choices[0]?.message?.content ||
      'Maaf, saya belum bisa memproses pesan tersebut.';

    return res.status(200).json({
      success: true,
      data: { reply },
    });
  } catch (error) {
    next(error);
  }
};