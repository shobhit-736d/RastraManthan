const User = require('../models/User');
const Author = require('../models/Author');
const { createUserSchema, adminUpdateUserSchema } = require('../validators/authValidator');
const { logAudit } = require('../services/auditService');

/**
 * @desc Admin: Get all staff users
 * @route GET /api/v1/admin/users
 */
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Provision new staff user (REPORTER, EDITOR, SUPER_ADMIN)
 * @route POST /api/v1/admin/users
 */
exports.createUser = async (req, res, next) => {
  try {
    const validatedData = createUserSchema.parse(req.body);

    const existing = await User.findOne({ email: validatedData.email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    const user = await User.create(validatedData);

    await logAudit({
      user: req.user,
      action: 'USER_PROVISIONED',
      resource: 'User',
      resourceId: user._id,
      details: { email: user.email, role: user.role },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Staff user created successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Super Admin: Manage staff credentials (name, email, password reset), role, and status
 * @route PATCH /api/v1/admin/users/:id
 */
exports.updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = adminUpdateUserSchema.parse(req.body);

    const user = await User.findById(id).select('+password +refreshToken');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent demoting or deactivating the last active SUPER_ADMIN
    const nextRole = validatedData.role || user.role;
    const nextActive = typeof validatedData.isActive === 'boolean' ? validatedData.isActive : user.isActive;
    if (user.role === 'SUPER_ADMIN' && (nextRole !== 'SUPER_ADMIN' || nextActive === false)) {
      const superAdminCount = await User.countDocuments({ role: 'SUPER_ADMIN', isActive: true });
      if (superAdminCount <= 1) {
        return res.status(400).json({
          success: false,
          message: 'Cannot modify or deactivate the only active Super Administrator.',
        });
      }
    }

    const emailChanged = Boolean(validatedData.email && validatedData.email !== user.email);
    if (emailChanged) {
      const duplicate = await User.findOne({
        email: validatedData.email,
        _id: { $ne: user._id },
      }).lean();
      if (duplicate) {
        return res.status(400).json({
          success: false,
          message: 'This email address is already in use by another staff account.',
        });
      }
      user.email = validatedData.email;
    }

    if (validatedData.name !== undefined) user.name = validatedData.name;
    if (validatedData.role !== undefined) user.role = validatedData.role;
    if (typeof validatedData.isActive === 'boolean') user.isActive = validatedData.isActive;
    if (validatedData.designation !== undefined) user.designation = validatedData.designation;
    if (validatedData.bio !== undefined) user.bio = validatedData.bio;

    const passwordReset = Boolean(validatedData.newPassword);
    if (passwordReset) {
      user.password = validatedData.newPassword;
    }

    // Revoke existing refresh token whenever credentials, role, or activation state change
    if (emailChanged || passwordReset || validatedData.role || validatedData.isActive === false) {
      user.refreshToken = undefined;
    }

    await user.save();

    if (emailChanged) {
      await Author.updateOne({ userRef: user._id }, { $set: { email: user.email } }).catch(() => {});
    }

    await logAudit({
      user: req.user,
      action: passwordReset || emailChanged ? 'USER_CREDENTIALS_UPDATED' : 'USER_UPDATED',
      resource: 'User',
      resourceId: user._id,
      details: {
        targetEmail: user.email,
        role: user.role,
        isActive: user.isActive,
        emailChanged,
        passwordReset,
      },
      req,
    });

    res.status(200).json({
      success: true,
      message: passwordReset
        ? 'Staff credentials and password updated successfully'
        : 'Staff user updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};
