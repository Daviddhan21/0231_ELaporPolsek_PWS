import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcryptjs';
import { sequelize, User, Category } from '../models/index.js';

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to Supabase for seeding...');

    const categories = [
      { category_name: 'Kriminalitas', icon_code: 'ic_crime' },
      { category_name: 'Lalu Lintas', icon_code: 'ic_traffic' },
      { category_name: 'Ketertiban Umum', icon_code: 'ic_public_order' },
      { category_name: 'Bencana Alam', icon_code: 'ic_disaster' },
      { category_name: 'Kehilangan', icon_code: 'ic_lost' },
    ];

    for (const cat of categories) {
      await Category.findOrCreate({
        where: { category_name: cat.category_name },
        defaults: cat,
      });
    }

    const officerHash = await bcrypt.hash('Officer123!', 10);
    await User.findOrCreate({
      where: { email: 'officer@polsekprambanan.go.id' },
      defaults: {
        full_name: 'Bripka Budi Santoso',
        email: 'officer@polsekprambanan.go.id',
        password_hash: officerHash,
        phone_number: '081234567890',
        role: 'OFFICER',
        badge_number: 'NRP-89012345',
        unit_name: 'SPKT Polsek Prambanan',
      },
    });

    const userHash = await bcrypt.hash('User123!', 10);
    await User.findOrCreate({
      where: { email: 'pelapor@example.com' },
      defaults: {
        nik: '3404091234560001',
        full_name: 'Andi Wijaya',
        email: 'pelapor@example.com',
        password_hash: userHash,
        phone_number: '089876543210',
        role: 'PELAPOR',
      },
    });

    console.log('Seeding berhasil!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding gagal:', err);
    process.exit(1);
  }
};

seed();