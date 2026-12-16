import dotenv from 'dotenv';
import sequelize from './config/database.js';

dotenv.config();

sequelize.authenticate()
  .then(() => console.log('SUKSES NYAMBUNG KE SUPABASE!'))
  .catch((err) => console.error('GAGAL NYAMBUNG:', err));