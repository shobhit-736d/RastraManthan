const User = require('../models/User');
const { createUserSchema } = require('../validators/authValidator');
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
 * @desc Admin: Update user role / status
 * @route PATCH /api/v1/admin/users/:id
 */
exports.updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role, isActive, designation, bio } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent demoting or deactivating the last active SUPER_ADMIN
    if (user.role === 'SUPER_ADMIN' && (role !== 'SUPER_ADMIN' || isActive === false)) {
      const superAdminCount = await User.countDocuments({ role: 'SUPER_ADMIN', isActive: true });
      if (superAdminCount <= 1) {
        return res.status(400).json({
          success: false,
          message: 'Cannot modify or deactivate the only active Super Administrator.',
        });
      }
    }

    if (role) user.role = role;
    if (typeof isActive === 'boolean') user.isActive = isActive;
    if (designation) user.designation = designation;
    if (bio) user.bio = bio;

    await user.save();

    await logAudit({
      user: req.user,
      action: 'USER_UPDATED',
      resource: 'User',
      resourceId: user._id,
      details: { role: user.role, isActive: user.isActive },
      req,
    });

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

