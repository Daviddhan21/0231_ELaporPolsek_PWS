import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'E-Lapor Polsek Prambanan API',
      version: '1.0.0',
      description: 'REST API untuk sistem pelaporan masyarakat E-Lapor Polsek Prambanan (Project Akhir PWS - UMY).',
    },
    tags: [
      { name: 'Auth', description: 'Registrasi, Login, Refresh Token, Logout, dan Profil' },
      { name: 'Categories', description: 'Manajemen kategori laporan' },
      { name: 'Reports', description: 'CRUDS laporan masyarakat & validasi yurisdiksi Haversine' },
      { name: 'Responses', description: 'Tanggapan resmi dari petugas (OFFICER)' },
      { name: 'Comments', description: 'Komentar pada laporan' },
      { name: 'Chatbot', description: 'Asisten Virtual AI E-Lapor Polsek Prambanan' },
    ],
    servers: [
      { url: 'https://0231-e-lapor-polsek-pws.vercel.app', description: 'Production (Vercel)' },
      { url: 'http://localhost:5000', description: 'Local Development' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;