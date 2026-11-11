const SiteSettings = require('../models/SiteSettings');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Get site settings
 * @route GET /api/v1/settings
 */
exports.getSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne().lean();

    if (!settings) {
      settings = await SiteSettings.create({});
    }

    res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update site settings
 * @route PUT /api/v1/admin/settings
 */
exports.updateSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne();

    if (!settings) {
      settings = await SiteSettings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }

    await logAudit({
      user: req.user,
      action: 'SITE_SETTINGS_UPDATED',
      resource: 'SiteSettings',
      resourceId: settings._id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Site settings updated successfully',
      settings,
    });
  } catch (error) {
    next(error);
  }
};

