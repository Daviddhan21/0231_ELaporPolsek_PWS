import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Category = sequelize.define('Category', {
  category_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  category_name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  icon_code: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
}, {
  tableName: 'categories',
  timestamps: false,
});

export default Category;