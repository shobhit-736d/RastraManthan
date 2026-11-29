const Article = require('../models/Article');
const Author = require('../models/Author');
const Category = require('../models/Category');
const User = require('../models/User');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const ArticleView = require('../models/ArticleView');
const Video = require('../models/Video');

/**
 * @desc Admin/Editor/Reporter: Get role-scoped dashboard analytics
 * @route GET /api/v1/admin/analytics/dashboard
 */
exports.getDashboardAnalytics = async (req, res, next) => {
  try {
    // Reporter-scoped dashboard metrics
    if (req.user?.role === 'REPORTER') {
      const authorDoc = await Author.findOne({ userRef: req.user._id }).lean();
      const ownerMatch = authorDoc
        ? { $or: [{ author: authorDoc._id }, { createdBy: req.user._id }] }
        : { createdBy: req.user._id };

      const [
        totalArticles,
        publishedArticles,
        draftArticles,
        pendingArticles,
        scheduledArticles,
        myArticles,
        viewsSumResult,
        categoryDistribution,
      ] = await Promise.all([
        Article.countDocuments(ownerMatch),
        Article.countDocuments({ ...ownerMatch, status: 'PUBLISHED' }),
        Article.countDocuments({ ...ownerMatch, status: 'DRAFT' }),
        Article.countDocuments({ ...ownerMatch, status: 'PENDING_REVIEW' }),
        Article.countDocuments({ ...ownerMatch, status: 'SCHEDULED' }),
        Article.find(ownerMatch)
          .populate('category', 'name slug')
          .sort({ updatedAt: -1 })
          .limit(10)
          .select('slug status viewsCount publishedAt updatedAt translations primaryLanguage')
          .lean(),
        Article.aggregate([
          { $match: ownerMatch },
          { $group: { _id: null, totalViews: { $sum: '$viewsCount' } } },
        ]),
        Article.aggregate([
          { $match: ownerMatch },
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
        ]),
      ]);

      return res.status(200).json({
        success: true,
        data: {
          role: 'REPORTER',
          stats: {
            totalArticles,
            publishedArticles,
            draftArticles,
            pendingArticles,
            scheduledArticles,
            totalViews: viewsSumResult[0]?.totalViews || 0,
          },
          myArticles,
          mostViewedArticles: myArticles.slice(0, 5),
          recentViews: [],
          categoryDistribution,
        },
      });
    }

    // Super Admin & Editor dashboard metrics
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
      pendingReviewArticles,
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
      Article.find({ status: 'PENDING_REVIEW' })
        .populate('category', 'name slug')
        .populate('author', 'name')
        .sort({ updatedAt: -1 })
        .limit(6)
        .select('slug status updatedAt translations author category')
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
        role: req.user?.role || 'EDITOR',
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
        pendingReviewArticles,
        recentViews: recentViews.reverse(),
        categoryDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};
