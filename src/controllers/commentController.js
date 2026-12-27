import { ReportComment, Report, User } from '../models/index.js';

export const getCommentsByReport = async (req, res, next) => {
  try {
    const { report_id } = req.params;
    const comments = await ReportComment.findAll({
      where: { report_id },
      include: [
        { model: User, as: 'sender', attributes: ['user_id', 'full_name', 'role'] },
      ],
      order: [['created_at', 'ASC']],
    });

    return res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (err) {
    next(err);
  }
};

export const createComment = async (req, res, next) => {
  try {
    const { report_id, message } = req.body;
    if (!report_id || !message) {
      return res.status(400).json({
        success: false,
        message: 'report_id dan message wajib diisi.',
      });
    }

    const report = await Report.findByPk(report_id);
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    const comment = await ReportComment.create({
      report_id,
      user_id: req.user.user_id,
      message,
    });

    return res.status(201).json({
      success: true,
      message: 'Komentar berhasil ditambahkan.',
      data: comment,
    });
  } catch (err) {
    next(err);
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const comment = await ReportComment.findByPk(req.params.id);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Komentar tidak ditemukan.',
      });
    }

    if (comment.user_id !== req.user.user_id) {
      return res.status(403).json({
        success: false,
        message: 'Anda hanya dapat mengubah komentar sendiri.',
      });
    }

    const { message } = req.body;
    await comment.update({ message: message ?? comment.message });

    return res.status(200).json({
      success: true,
      message: 'Komentar berhasil diperbarui.',
      data: comment,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    const comment = await ReportComment.findByPk(req.params.id);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Komentar tidak ditemukan.',
      });
    }

    if (req.user.role !== 'OFFICER' && comment.user_id !== req.user.user_id) {
      return res.status(403).json({
        success: false,
        message: 'Anda tidak memiliki izin menghapus komentar ini.',
      });
    }

    await comment.destroy();
    return res.status(200).json({
      success: true,
      message: 'Komentar berhasil dihapus.',
    });
  } catch (err) {
    next(err);
  }
};