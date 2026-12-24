import sequelize from '../config/database.js';
import User from './User.js';
import Category from './Category.js';
import Report from './Report.js';
import ReportResponse from './ReportResponse.js';
import ReportComment from './ReportComment.js';

User.hasMany(Report, { foreignKey: 'user_id', as: 'reports', onDelete: 'CASCADE' });
Report.belongsTo(User, { foreignKey: 'user_id', as: 'reporter' });

Category.hasMany(Report, { foreignKey: 'category_id', as: 'reports', onDelete: 'RESTRICT' });
Report.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

Report.hasMany(ReportResponse, { foreignKey: 'report_id', as: 'responses', onDelete: 'CASCADE' });
ReportResponse.belongsTo(Report, { foreignKey: 'report_id', as: 'report' });

User.hasMany(ReportResponse, { foreignKey: 'officer_id', as: 'officer_responses', onDelete: 'RESTRICT' });
ReportResponse.belongsTo(User, { foreignKey: 'officer_id', as: 'officer' });

Report.hasMany(ReportComment, { foreignKey: 'report_id', as: 'comments', onDelete: 'CASCADE' });
ReportComment.belongsTo(Report, { foreignKey: 'report_id', as: 'report' });

User.hasMany(ReportComment, { foreignKey: 'user_id', as: 'comments', onDelete: 'CASCADE' });
ReportComment.belongsTo(User, { foreignKey: 'user_id', as: 'sender' });

export {
  sequelize,
  User,
  Category,
  Report,
  ReportResponse,
  ReportComment,
};