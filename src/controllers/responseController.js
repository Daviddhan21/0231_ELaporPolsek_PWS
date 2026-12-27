import { ReportResponse, Report, User } from '../models/index.js';

export const getResponsesByReport = async (req, res, next) => {
  try {
    const { report_id } = req.params;
    const responses = await ReportResponse.findAll({
      where: { report_id },
      include: [
        { model: User, as: 'officer', attributes: ['user_id', 'full_name', 'badge_number', 'unit_name'] },
      ],
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      data: responses,
    });
  } catch (err) {
    next(err);
  }
};

export const createResponse = async (req, res, next) => {
  try {
    const { report_id, action_taken, response_notes, proof_image_url, updated_status } = req.body;
    if (!report_id || !action_taken || !updated_status) {
      return res.status(400).json({
        success: false,
        message: 'report_id, action_taken, dan updated_status wajib diisi.',
      });
    }

    const report = await Report.findByPk(report_id);
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    const response = await ReportResponse.create({
      report_id,
      officer_id: req.user.user_id,
      action_taken,
      response_notes: response_notes || null,
      proof_image_url: proof_image_url || null,
      updated_status,
    });

    await report.update({ status: updated_status });

    return res.status(201).json({
      success: true,
      message: 'Tanggapan petugas berhasil ditambahkan.',
      data: response,
    });
  } catch (err) {
    next(err);
  }
};

export const updateResponse = async (req, res, next) => {
  try {
    const response = await ReportResponse.findByPk(req.params.id);
    if (!response) {
      return res.status(404).json({
        success: false,
        message: 'Tanggapan tidak ditemukan.',
      });
    }

    const { action_taken, response_notes, proof_image_url, updated_status } = req.body;
    await response.update({
      action_taken: action_taken ?? response.action_taken,
      response_notes: response_notes ?? response.response_notes,
      proof_image_url: proof_image_url ?? response.proof_image_url,
      updated_status: updated_status ?? response.updated_status,
    });

    if (updated_status) {
      await Report.update({ status: updated_status }, { where: { report_id: response.report_id } });
    }

    return res.status(200).json({
      success: true,
      message: 'Tanggapan berhasil diperbarui.',
      data: response,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteResponse = async (req, res, next) => {
  try {
    const response = await ReportResponse.findByPk(req.params.id);
    if (!response) {
      return res.status(404).json({
        success: false,
        message: 'Tanggapan tidak ditemukan.',
      });
    }

    await response.destroy();
    return res.status(200).json({
      success: true,
      message: 'Tanggapan berhasil dihapus.',
    });
  } catch (err) {
    next(err);
  }
};