const Article = require('../models/Article');
const Category = require('../models/Category');
const User = require('../models/User');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const ArticleView = require('../models/ArticleView');
const Video = require('../models/Video');

/**
 * @desc Admin: Get genuine editorial dashboard analytics
 * @route GET /api/v1/admin/analytics/dashboard
 */
exports.getDashboardAnalytics = async (req, res, next) => {
  try {
    const [
      totalArticles,
      publishedArticles,
      draftArticles,
      pendingArticles,
      scheduledArticles,
      totalCategories,
      totalUsers,
      totalSubscribers,
      totalVideos,
      mostViewedArticles,
      viewsSumResult,
      recentViews,
    ] = await Promise.all([
      Article.countDocuments(),
      Article.countDocuments({ status: 'PUBLISHED' }),
      Article.countDocuments({ status: 'DRAFT' }),
      Article.countDocuments({ status: 'PENDING_REVIEW' }),
      Article.countDocuments({ status: 'SCHEDULED' }),
      Category.countDocuments(),
      User.countDocuments(),
      NewsletterSubscriber.countDocuments({ isActive: true }),
      Video.countDocuments(),
      Article.find({ status: 'PUBLISHED' })
        .populate('category', 'name slug')
        .sort({ viewsCount: -1 })
        .limit(5)
        .select('title slug viewsCount publishedAt translations')
        .lean(),
      Article.aggregate([
        { $match: { status: 'PUBLISHED' } },
        { $group: { _id: null, totalViews: { $sum: '$viewsCount' } } },
      ]),
      // Daily view records for the past 7 days
      ArticleView.aggregate([
        {
          $group: {
            _id: '$date',
            views: { $sum: 1 },
          },
        },
        { $sort: { _id: -1 } },
        { $limit: 7 },
      ]),
    ]);

    const totalViews = viewsSumResult[0]?.totalViews || 0;

    // Category distribution
    const categoryDistribution = await Article.aggregate([
      { $match: { status: 'PUBLISHED' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'categoryInfo' } },
      { $unwind: '$categoryInfo' },
      {
        $project: {
          categoryNameHi: '$categoryInfo.name.hi',
          categoryNameEn: '$categoryInfo.name.en',
          slug: '$categoryInfo.slug',
          color: '$categoryInfo.color',
          count: 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        stats: {
          totalArticles,
          publishedArticles,
          draftArticles,
          pendingArticles,
          scheduledArticles,
          totalCategories,
          totalUsers,
          totalSubscribers,
          totalVideos,
          totalViews,
        },
        mostViewedArticles,
        recentViews: recentViews.reverse(),
        categoryDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

