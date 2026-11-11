const BreakingNews = require('../models/BreakingNews');
const { breakingNewsSchema } = require('../validators/breakingNewsValidator');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Get active breaking news items
 * @route GET /api/v1/breaking-news
 */
exports.getActiveBreakingNews = async (req, res, next) => {
  try {
    const now = new Date();
    const items = await BreakingNews.find({
      isActive: true,
      startsAt: { $lte: now },
      $or: [{ endsAt: null }, { endsAt: { $gte: now } }],
    })
      .populate('destinationArticle', 'slug title translations')
      .sort({ priority: -1, createdAt: -1 })
      .limit(10)
      .lean();

    res.status(200).json({
      success: true,
      count: items.length,
      breakingNews: items,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all breaking news items
 * @route GET /api/v1/admin/breaking-news
 */
exports.getAllBreakingNews = async (req, res, next) => {
  try {
    const items = await BreakingNews.find()
      .populate('destinationArticle', 'slug translations')
      .sort({ priority: -1, createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: items.length,
      breakingNews: items,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Create breaking news item
 * @route POST /api/v1/admin/breaking-news
 */
exports.createBreakingNews = async (req, res, next) => {
  try {
    const validatedData = breakingNewsSchema.parse(req.body);

    const item = await BreakingNews.create({
      ...validatedData,
      createdBy: req.user._id,
    });

    await logAudit({
      user: req.user,
      action: 'BREAKING_NEWS_CREATED',
      resource: 'BreakingNews',
      resourceId: item._id,
      details: { title: item.title },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Breaking news item created',
      breakingNews: item,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update breaking news item
 * @route PUT /api/v1/admin/breaking-news/:id
 */
exports.updateBreakingNews = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = breakingNewsSchema.partial().parse(req.body);

    const item = await BreakingNews.findByIdAndUpdate(id, validatedData, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ success: false, message: 'Breaking news item not found' });
    }

    await logAudit({
      user: req.user,
      action: 'BREAKING_NEWS_UPDATED',
      resource: 'BreakingNews',
      resourceId: item._id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Breaking news item updated',
      breakingNews: item,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Toggle active status
 * @route PATCH /api/v1/admin/breaking-news/:id/toggle
 */
exports.toggleBreakingNews = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await BreakingNews.findById(id);

    if (!item) {
      return res.status(404).json({ success: false, message: 'Breaking news item not found' });
    }

    item.isActive = !item.isActive;
    await item.save();

    res.status(200).json({
      success: true,
      message: `Breaking news ${item.isActive ? 'activated' : 'deactivated'}`,
      breakingNews: item,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete breaking news item
 * @route DELETE /api/v1/admin/breaking-news/:id
 */
exports.deleteBreakingNews = async (req, res, next) => {
  try {
    const { id } = req.params;
    await BreakingNews.findByIdAndDelete(id);

    await logAudit({
      user: req.user,
      action: 'BREAKING_NEWS_DELETED',
      resource: 'BreakingNews',
      resourceId: id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Breaking news deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

