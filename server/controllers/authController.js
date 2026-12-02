const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Author = require('../models/Author');
const {
  loginSchema,
  changePasswordSchema,
  updateOwnCredentialsSchema,
} = require('../validators/authValidator');
const { logAudit } = require('../services/auditService');

// Token generation helpers
const generateTokens = (user) => {
  const payload = {
    id: user._id,
    role: user.role,
    email: user.email,
  };

  const accessToken = jwt.sign(
    payload,
    process.env.JWT_ACCESS_SECRET || 'rastramanthan_super_secret_access_jwt_key_2026_xyz',
    { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '1d' }
  );

  const refreshToken = jwt.sign(
    payload,
    process.env.JWT_REFRESH_SECRET || 'rastramanthan_super_secret_refresh_jwt_key_2026_abc',
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
  );

  return { accessToken, refreshToken };
};

// Set cookies helper
const setAuthCookies = (res, accessToken, refreshToken) => {
  const isProduction = process.env.NODE_ENV === 'production';
  const sameSitePolicy = isProduction ? 'none' : 'lax';

  res.cookie('rm_access_token', accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: sameSitePolicy,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });

  if (refreshToken) {
    res.cookie('rm_refresh_token', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: sameSitePolicy,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
  }
};

// Clear cookies helper
const clearAuthCookies = (res) => {
  const isProduction = process.env.NODE_ENV === 'production';
  const cookieOpts = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
  };
  res.clearCookie('rm_access_token', cookieOpts);
  res.clearCookie('rm_refresh_token', cookieOpts);
};

/**
 * @desc Login user & obtain JWT tokens
 * @route POST /api/v1/auth/login
 */
exports.login = async (req, res, next) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const user = await User.findOne({ email: validatedData.email }).select('+password +role +isActive');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please contact an administrator.',
      });
    }

    const isMatch = await user.comparePassword(validatedData.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const { accessToken, refreshToken } = generateTokens(user);

    user.lastLogin = new Date();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    setAuthCookies(res, accessToken, refreshToken);

    await logAudit({
      user,
      action: 'USER_LOGIN',
      resource: 'User',
      resourceId: user._id,
      details: { email: user.email, role: user.role },
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        designation: user.designation,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Refresh access token using refresh token
 * @route POST /api/v1/auth/refresh
 */
exports.refresh = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.rm_refresh_token || req.body.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token required',
      });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || 'rastramanthan_super_secret_refresh_jwt_key_2026_abc'
    );

    const user = await User.findById(decoded.id).select('+refreshToken +role +isActive');
    if (!user || !user.isActive) {
      clearAuthCookies(res);
      return res.status(401).json({
        success: false,
        message: 'Invalid refresh token or inactive user',
      });
    }

    const tokens = generateTokens(user);
    user.refreshToken = tokens.refreshToken;
    await user.save({ validateBeforeSave: false });

    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    res.status(200).json({
      success: true,
      accessToken: tokens.accessToken,
    });
  } catch (error) {
    clearAuthCookies(res);
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired refresh token',
    });
  }
};

/**
 * @desc Logout current user
 * @route POST /api/v1/auth/logout
 */
exports.logout = async (req, res, next) => {
  try {
    if (req.user) {
      await User.findByIdAndUpdate(req.user._id, { $unset: { refreshToken: 1 } });
    }
    clearAuthCookies(res);
    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Get currently authenticated user
 * @route GET /api/v1/auth/me
 */
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Change user password
 * @route POST /api/v1/auth/change-password
 */
exports.changePassword = async (req, res, next) => {
  try {
    const validatedData = changePasswordSchema.parse(req.body);
    const user = await User.findById(req.user._id).select('+password');

    const isMatch = await user.comparePassword(validatedData.currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }

    const { accessToken, refreshToken } = generateTokens(user);
    user.password = validatedData.newPassword;
    user.refreshToken = refreshToken;
    await user.save();

    setAuthCookies(res, accessToken, refreshToken);

    await logAudit({
      user,
      action: 'PASSWORD_CHANGED',
      resource: 'User',
      resourceId: user._id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Password updated successfully',
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Update currently authenticated user's own credentials & profile (SUPER_ADMIN, EDITOR, REPORTER)
 * @route PUT /api/v1/auth/credentials
 */
exports.updateOwnCredentials = async (req, res, next) => {
  try {
    const validatedData = updateOwnCredentialsSchema.parse(req.body);
    const user = await User.findById(req.user._id).select('+password +role +isActive');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const emailChanged = Boolean(validatedData.email && validatedData.email !== user.email);
    const passwordChanged = Boolean(validatedData.newPassword);

    // Require currentPassword verification for sensitive credential changes (email or password)
    if (emailChanged || passwordChanged) {
      if (!validatedData.currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required to change your login email or password.',
        });
      }
      const isMatch = await user.comparePassword(validatedData.currentPassword);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: 'Current password is incorrect.',
        });
      }
    }

    if (emailChanged) {
      const existingEmail = await User.findOne({
        email: validatedData.email,
        _id: { $ne: user._id },
      }).lean();
      if (existingEmail) {
        return res.status(400).json({
          success: false,
          message: 'This email address is already registered to another staff account.',
        });
      }
      user.email = validatedData.email;
    }

    if (validatedData.name !== undefined) user.name = validatedData.name;
    if (validatedData.designation !== undefined) user.designation = validatedData.designation;
    if (validatedData.bio !== undefined) user.bio = validatedData.bio;
    if (passwordChanged) user.password = validatedData.newPassword;

    const { accessToken, refreshToken } = generateTokens(user);
    if (emailChanged || passwordChanged) {
      user.refreshToken = refreshToken;
    }

    await user.save();

    if (emailChanged) {
      await Author.updateOne({ userRef: user._id }, { $set: { email: user.email } }).catch(() => {});
    }

    setAuthCookies(res, accessToken, refreshToken);

    await logAudit({
      user,
      action: 'OWN_CREDENTIALS_UPDATED',
      resource: 'User',
      resourceId: user._id,
      details: { emailChanged, passwordChanged },
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Your credentials and profile have been updated successfully.',
      accessToken,
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        designation: user.designation,
        bio: user.bio,
      },
    });
  } catch (error) {
    next(error);
  }
};

