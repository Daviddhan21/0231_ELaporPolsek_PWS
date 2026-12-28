import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

const generateTokens = (user) => {
  const payload = {
    user_id: user.user_id,
    email: user.email,
    role: user.role,
    full_name: user.full_name,
  };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || '1d',
  });

  const refreshToken = jwt.sign(
    { user_id: user.user_id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d' }
  );

  return { accessToken, refreshToken };
};

export const register = async (req, res, next) => {
  try {
    const { nik, full_name, email, password, phone_number, role, badge_number, unit_name } = req.body;

    if (!full_name || !email || !password || !phone_number) {
      return res.status(400).json({
        success: false,
        message: 'Nama lengkap, email, password, dan nomor HP wajib diisi.',
      });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Email sudah terdaftar.',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      nik: role === 'OFFICER' ? null : nik || null,
      full_name,
      email,
      password_hash,
      phone_number,
      role: role === 'OFFICER' ? 'OFFICER' : 'PELAPOR',
      badge_number: role === 'OFFICER' ? badge_number || null : null,
      unit_name: role === 'OFFICER' ? unit_name || null : null,
    });

    const userData = newUser.toJSON();
    delete userData.password_hash;
    delete userData.refresh_token;

    return res.status(201).json({
      success: true,
      message: 'Registrasi berhasil.',
      data: userData,
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email dan password wajib diisi.',
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Email atau password salah.',
      });
    }

    const { accessToken, refreshToken } = generateTokens(user);
    await user.update({ refresh_token: refreshToken });

    const userData = user.toJSON();
    delete userData.password_hash;
    delete userData.refresh_token;

    return res.status(200).json({
      success: true,
      message: 'Login berhasil.',
      data: {
        user: userData,
        access_token: accessToken,
        refresh_token: refreshToken,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { refresh_token } = req.body;
    if (!refresh_token) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token wajib dikirim.',
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(refresh_token, process.env.JWT_REFRESH_SECRET);
    } catch {
      return res.status(401).json({
        success: false,
        message: 'Refresh token tidak valid atau kadaluarsa.',
      });
    }

    const user = await User.findOne({
      where: { user_id: decoded.user_id, refresh_token },
    });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token tidak dikenali.',
      });
    }

    const tokens = generateTokens(user);
    await user.update({ refresh_token: tokens.refreshToken });

    return res.status(200).json({
      success: true,
      message: 'Token berhasil diperbarui.',
      data: {
        access_token: tokens.accessToken,
        refresh_token: tokens.refreshToken,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.user_id);
    if (user) {
      await user.update({ refresh_token: null });
    }
    return res.status(200).json({
      success: true,
      message: 'Logout berhasil.',
    });
  } catch (err) {
    next(err);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.user_id, {
      attributes: { exclude: ['password_hash', 'refresh_token'] },
    });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User tidak ditemukan.',
      });
    }
    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};