import dotenv from 'dotenv';
import { sequelize } from './models/index.js';

dotenv.config();

const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to Supabase!');
    await sequelize.sync({ alter: true });
    console.log('5 TABEL BERHASIL DIBUAT DI SUPABASE!');
  } catch (err) {
    console.error('GAGAL SYNC:', err);
  }
};

syncDatabase();