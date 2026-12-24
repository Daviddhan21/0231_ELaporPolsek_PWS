import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ReportResponse = sequelize.define('ReportResponse', {
  response_id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  report_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  officer_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  action_taken: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  response_notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  proof_image_url: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  updated_status: {
    type: DataTypes.ENUM('PENDING', 'IN_PROGRESS', 'SOLVED', 'TRANSFERRED', 'REJECTED'),
    allowNull: false,
  },
}, {
  tableName: 'report_responses',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

export default ReportResponse;