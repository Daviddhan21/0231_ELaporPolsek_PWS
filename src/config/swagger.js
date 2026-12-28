import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'E-Lapor Polsek Prambanan API',
      version: '1.0.0',
      description: 'REST API untuk sistem pelaporan masyarakat E-Lapor Polsek Prambanan (Project Akhir PWS - UMY).',
    },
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