const Advertisement = require('../models/Advertisement');
const { adSchema } = require('../validators/adValidator');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Get active ads for a placement
 * @route GET /api/v1/ads/:placement
 */
exports.getAdsByPlacement = async (req, res, next) => {
  try {
    const { placement } = req.params;
    const now = new Date();

    const ads = await Advertisement.find({
      placement,
      isActive: true,
      startsAt: { $lte: now },
      $or: [{ endsAt: null }, { endsAt: { $gte: now } }],
    })
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(3)
      .lean();

    // Increment viewCount asynchronously for served ads
    if (ads.length > 0) {
      const ids = ads.map((ad) => ad._id);
      Advertisement.updateMany({ _id: { $in: ids } }, { $inc: { viewCount: 1 } }).exec();
    }

    res.status(200).json({
      success: true,
      ads,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Record ad click
 * @route POST /api/v1/ads/:id/click
 */
exports.recordClick = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Advertisement.findByIdAndUpdate(id, { $inc: { clickCount: 1 } });
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all ads
 * @route GET /api/v1/admin/ads
 */
exports.getAllAds = async (req, res, next) => {
  try {
    const ads = await Advertisement.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({
      success: true,
      count: ads.length,
      ads,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Create advertisement
 * @route POST /api/v1/admin/ads
 */
exports.createAd = async (req, res, next) => {
  try {
    const validatedData = adSchema.parse(req.body);

    const ad = await Advertisement.create({
      ...validatedData,
      createdBy: req.user._id,
    });

    await logAudit({
      user: req.user,
      action: 'AD_CREATED',
      resource: 'Advertisement',
      resourceId: ad._id,
      details: { title: ad.title, placement: ad.placement },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Advertisement created successfully',
      ad,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update advertisement
 * @route PUT /api/v1/admin/ads/:id
 */
exports.updateAd = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = adSchema.partial().parse(req.body);

    const ad = await Advertisement.findByIdAndUpdate(id, validatedData, {
      new: true,
      runValidators: true,
    });

    if (!ad) {
      return res.status(404).json({ success: false, message: 'Advertisement not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Advertisement updated successfully',
      ad,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete advertisement
 * @route DELETE /api/v1/admin/ads/:id
 */
exports.deleteAd = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Advertisement.findByIdAndDelete(id);

    await logAudit({
      user: req.user,
      action: 'AD_DELETED',
      resource: 'Advertisement',
      resourceId: id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Advertisement deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

