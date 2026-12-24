import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const User = sequelize.define('User', {
  user_id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  nik: {
    type: DataTypes.STRING(16),
    allowNull: true,
    unique: true,
  },
  full_name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  },
  password_hash: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.STRING(15),
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('PELAPOR', 'OFFICER'),
    allowNull: false,
    defaultValue: 'PELAPOR',
  },
  badge_number: {
    type: DataTypes.STRING(20),
    allowNull: true,
    unique: true,
  },
  unit_name: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  refresh_token: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

export default User;