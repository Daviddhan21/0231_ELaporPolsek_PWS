import { Op } from 'sequelize';
import { Category } from '../models/index.js';

export const getAllCategories = async (req, res, next) => {
  try {
    const { search } = req.query;
    const where = search
      ? { category_name: { [Op.iLike]: `%${search}%` } }
      : {};

    const categories = await Category.findAll({
      where,
      order: [['category_id', 'ASC']],
    });

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (err) {
    next(err);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }
    return res.status(200).json({
      success: true,
      data: category,
    });
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { category_name, icon_code } = req.body;
    if (!category_name || !icon_code) {
      return res.status(400).json({
        success: false,
        message: 'Nama kategori dan icon_code wajib diisi.',
      });
    }

    const newCategory = await Category.create({ category_name, icon_code });
    return res.status(201).json({
      success: true,
      message: 'Kategori berhasil ditambahkan.',
      data: newCategory,
    });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }

    const { category_name, icon_code } = req.body;
    await category.update({
      category_name: category_name ?? category.category_name,
      icon_code: icon_code ?? category.icon_code,
    });

    return res.status(200).json({
      success: true,
      message: 'Kategori berhasil diperbarui.',
      data: category,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }

    await category.destroy();
    return res.status(200).json({
      success: true,
      message: 'Kategori berhasil dihapus.',
    });
  } catch (err) {
    next(err);
  }
};