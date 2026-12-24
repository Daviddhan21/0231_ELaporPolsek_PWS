import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ReportComment = sequelize.define('ReportComment', {
  comment_id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  report_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'report_comments',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

export default ReportComment;