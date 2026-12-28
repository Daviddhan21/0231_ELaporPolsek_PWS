import { Op } from 'sequelize';
import { Report, Category, User, ReportResponse, ReportComment } from '../models/index.js';
import { checkJurisdiction } from '../utils/geoUtils.js';

export const getAllReports = async (req, res, next) => {
  try {
    const { search, status, category_id, priority_level } = req.query;
    const where = {};

    if (req.user.role === 'PELAPOR') {
      where.user_id = req.user.user_id;
    }

    if (status) where.status = status;
    if (category_id) where.category_id = category_id;
    if (priority_level) where.priority_level = priority_level;
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { incident_location: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const reports = await Report.findAll({
      where,
      include: [
        { model: Category, as: 'category', attributes: ['category_id', 'category_name', 'icon_code'] },
        { model: User, as: 'reporter', attributes: ['user_id', 'full_name', 'phone_number'] },
      ],
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({ success: true, data: reports });
  } catch (err) {
    next(err);
  }
};

export const getReportById = async (req, res, next) => {
  try {
    const report = await Report.findByPk(req.params.id, {
      include: [
        { model: Category, as: 'category', attributes: ['category_id', 'category_name', 'icon_code'] },
        { model: User, as: 'reporter', attributes: ['user_id', 'full_name', 'email', 'phone_number'] },
        {
          model: ReportResponse,
          as: 'responses',
          include: [{ model: User, as: 'officer', attributes: ['user_id', 'full_name', 'badge_number', 'unit_name'] }],
        },
        {
          model: ReportComment,
          as: 'comments',
          include: [{ model: User, as: 'sender', attributes: ['user_id', 'full_name', 'role'] }],
        },
      ],
    });

    if (!report) {
      return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
    }
    if (req.user.role === 'PELAPOR' && report.user_id !== req.user.user_id) {
      return res.status(403).json({ success: false, message: 'Anda tidak memiliki akses ke laporan ini.' });
    }

    return res.status(200).json({ success: true, data: report });
  } catch (err) {
    next(err);
  }
};

export const createReport = async (req, res, next) => {
  try {
    const {
      category_id, title, description, priority_level,
      incident_location, latitude, longitude, image_url, is_anonymous,
    } = req.body;

    if (!category_id || !title || !description || !incident_location || latitude == null || longitude == null) {
      return res.status(400).json({ success: false, message: 'Field wajib laporan belum lengkap.' });
    }

    const maxPending = parseInt(process.env.MAX_PENDING_REPORTS || '3', 10);
    const pendingCount = await Report.count({
      where: { user_id: req.user.user_id, status: 'PENDING' },
    });
    if (pendingCount >= maxPending) {
      return res.status(429).json({ success: false, message: `Batas maksimal ${maxPending} laporan PENDING tercapai.` });
    }

    const { outOfJurisdiction } = checkJurisdiction(parseFloat(latitude), parseFloat(longitude));

    const newReport = await Report.create({
      user_id: req.user.user_id,
      category_id,
      title,
      description,
      priority_level: priority_level || 'MEDIUM',
      incident_location,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      image_url: image_url || null,
      is_anonymous: Boolean(is_anonymous),
      out_of_jurisdiction: outOfJurisdiction,
      status: 'PENDING',
    });

    return res.status(201).json({
      success: true,
      message: outOfJurisdiction
        ? 'Laporan dibuat, namun berada di luar yurisdiksi Polsek Prambanan.'
        : 'Laporan berhasil dibuat.',
      data: newReport,
    });
  } catch (err) {
    next(err);
  }
};

export const updateReport = async (req, res, next) => {
  try {
    const report = await Report.findByPk(req.params.id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
    }
    if (req.user.role === 'PELAPOR' && report.user_id !== req.user.user_id) {
      return res.status(403).json({ success: false, message: 'Anda tidak memiliki izin mengubah laporan ini.' });
    }

    const {
      category_id, title, description, priority_level,
      incident_location, latitude, longitude, image_url, status,
    } = req.body;

    let out_of_jurisdiction = report.out_of_jurisdiction;
    const newLat = latitude != null ? parseFloat(latitude) : report.latitude;
    const newLng = longitude != null ? parseFloat(longitude) : report.longitude;
    if (latitude != null || longitude != null) {
      out_of_jurisdiction = checkJurisdiction(newLat, newLng).outOfJurisdiction;
    }

    await report.update({
      category_id: category_id ?? report.category_id,
      title: title ?? report.title,
      description: description ?? report.description,
      priority_level: priority_level ?? report.priority_level,
      incident_location: incident_location ?? report.incident_location,
      latitude: newLat,
      longitude: newLng,
      image_url: image_url ?? report.image_url,
      out_of_jurisdiction,
      status: req.user.role === 'OFFICER' && status ? status : report.status,
    });

    return res.status(200).json({ success: true, message: 'Laporan berhasil diperbarui.', data: report });
  } catch (err) {
    next(err);
  }
};

export const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findByPk(req.params.id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
    }
    if (req.user.role === 'PELAPOR' && report.user_id !== req.user.user_id) {
      return res.status(403).json({ success: false, message: 'Anda tidak memiliki izin menghapus laporan ini.' });
    }

    await report.destroy();
    return res.status(200).json({ success: true, message: 'Laporan berhasil dihapus.' });
  } catch (err) {
    next(err);
  }
};