const crypto = require('crypto');
const sanitizeHtml = require('sanitize-html');
const Article = require('../models/Article');
const Category = require('../models/Category');
const Author = require('../models/Author');
const ArticleView = require('../models/ArticleView');
const { createArticleSchema, updateArticleSchema } = require('../validators/articleValidator');
const { logAudit } = require('../services/auditService');

// HTML Sanitization configuration for TipTap editor content
const sanitizeOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat([
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'iframe', 'u', 's', 'span', 'figure', 'figcaption'
  ]),
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    img: ['src', 'alt', 'title', 'width', 'height', 'loading', 'class'],
    iframe: ['src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen', 'class'],
    a: ['href', 'name', 'target', 'rel', 'class'],
    span: ['class', 'style'],
    p: ['class'],
    h2: ['class', 'id'],
    h3: ['class', 'id'],
  },
  allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'player.vimeo.com'],
};

// Helper to calculate reading time in minutes
const calculateReadTime = (contentHi = '', contentEn = '') => {
  const plainTextHi = contentHi.replace(/<[^>]*>/g, ' ');
  const plainTextEn = contentEn.replace(/<[^>]*>/g, ' ');
  const wordCount = (plainTextHi + ' ' + plainTextEn).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 180));
};

/**
 * @desc Public: Get published articles with pagination and filtering
 * @route GET /api/v1/articles
 */
exports.getArticles = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      tag,
      lead,
      breaking,
      trending,
      editorPick,
      author,
      lang = 'hi',
    } = req.query;

    const query = {
      status: 'PUBLISHED',
      publishedAt: { $lte: new Date() },
    };

    if (category) {
      const catDoc = await Category.findOne({ slug: category });
      if (catDoc) {
        query.category = catDoc._id;
      } else {
        return res.status(200).json({ success: true, count: 0, total: 0, articles: [] });
      }
    }

    if (tag) {
      query.tags = tag;
    }

    if (lead === 'true') {
      query.isLeadStory = true;
    }

    if (breaking === 'true') {
      query.isBreaking = true;
    }

    if (trending === 'true') {
      query.isTrending = true;
    }

    if (editorPick === 'true') {
      query.isEditorPick = true;
    }

    if (author) {
      const authorDoc = await Author.findOne({ slug: author });
      if (authorDoc) query.author = authorDoc._id;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [articles, total] = await Promise.all([
      Article.find(query)
        .populate('category', 'name slug color')
        .populate('author', 'name slug designation avatar')
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Article.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count: articles.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      articles,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Get single article by slug
 * @route GET /api/v1/articles/:slug
 */
exports.getArticleBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const article = await Article.findOne({ slug })
      .populate('category', 'name slug description color')
      .populate('author', 'name slug designation bio avatar socialLinks')
      .lean();

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found',
      });
    }

    // If article is not published and requester is not authenticated admin/editor
    if (article.status !== 'PUBLISHED' && (!req.user || (req.user.role !== 'SUPER_ADMIN' && req.user.role !== 'EDITOR'))) {
      return res.status(404).json({
        success: false,
        message: 'Article is not published or has been withdrawn.',
      });
    }

    res.status(200).json({
      success: true,
      article,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Get related articles
 * @route GET /api/v1/articles/:id/related
 */
exports.getRelatedArticles = async (req, res, next) => {
  try {
    const { id } = req.params;
    const current = await Article.findById(id).select('category tags');

    if (!current) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    const related = await Article.find({
      _id: { $ne: current._id },
      status: 'PUBLISHED',
      publishedAt: { $lte: new Date() },
      $or: [
        { category: current.category },
        { tags: { $in: current.tags || [] } },
      ],
    })
      .populate('category', 'name slug color')
      .populate('author', 'name slug avatar')
      .sort({ publishedAt: -1 })
      .limit(4)
      .lean();

    res.status(200).json({
      success: true,
      articles: related,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Get trending articles based on views
 * @route GET /api/v1/trending
 */
exports.getTrendingArticles = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 6;
    const articles = await Article.find({
      status: 'PUBLISHED',
      publishedAt: { $lte: new Date() },
    })
      .populate('category', 'name slug color')
      .populate('author', 'name slug')
      .sort({ viewsCount: -1, publishedAt: -1 })
      .limit(limit)
      .lean();

    res.status(200).json({
      success: true,
      articles,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Search articles bilingually with full text & filters
 * @route GET /api/v1/search
 */
exports.searchArticles = async (req, res, next) => {
  try {
    const { q = '', category, page = 1, limit = 10, lang = 'hi' } = req.query;

    if (!q.trim()) {
      return res.status(200).json({ success: true, count: 0, total: 0, articles: [] });
    }

    const regex = new RegExp(q.trim(), 'i');
    const query = {
      status: 'PUBLISHED',
      publishedAt: { $lte: new Date() },
      $or: [
        { 'translations.hi.title': regex },
        { 'translations.hi.excerpt': regex },
        { 'translations.en.title': regex },
        { 'translations.en.excerpt': regex },
        { tags: regex },
      ],
    };

    if (category) {
      const catDoc = await Category.findOne({ slug: category });
      if (catDoc) query.category = catDoc._id;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [articles, total] = await Promise.all([
      Article.find(query)
        .populate('category', 'name slug color')
        .populate('author', 'name slug avatar')
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Article.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      query: q,
      count: articles.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      articles,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Record genuine article view
 * @route POST /api/v1/articles/:id/view
 */
exports.recordView = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { lang = 'hi' } = req.body;

    const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const userAgent = req.headers['user-agent'] || 'unknown';
    const today = new Date().toISOString().split('T')[0];

    const viewerHash = crypto.createHash('sha256').update(`${ip}-${userAgent}-${today}`).digest('hex');

    // Attempt to record unique view for today
    try {
      await ArticleView.create({
        article: id,
        date: today,
        viewerHash,
        language: lang === 'en' ? 'en' : 'hi',
        referrer: req.headers['referer'] || '',
      });

      // Increment article view count
      await Article.findByIdAndUpdate(id, { $inc: { viewsCount: 1 } });
    } catch (uniqueErr) {
      // Duplicate view from same user today, ignore safely
    }

    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all articles (drafts, pending review, published)
 * @route GET /api/v1/admin/articles
 */
exports.getAdminArticles = async (req, res, next) => {
  try {
    const { id, status, category, author, search, isDemoContent, page = 1, limit = 20 } = req.query;
    const query = {};

    if (id) query._id = id;
    if (status) query.status = status;
    if (category) query.category = category;
    if (author) query.author = author;
    if (isDemoContent === 'true') query.isDemoContent = true;
    if (isDemoContent === 'false') query.isDemoContent = false;

    // Reporters can only see their own articles (by linked Author or createdBy)
    if (req.user.role === 'REPORTER') {
      const authorDoc = await Author.findOne({ userRef: req.user._id });
      const ownerCondition = authorDoc
        ? { $or: [{ author: authorDoc._id }, { createdBy: req.user._id }] }
        : { createdBy: req.user._id };

      if (search) {
        const regex = new RegExp(search, 'i');
        query.$and = [
          ownerCondition,
          {
            $or: [
              { 'translations.hi.title': regex },
              { 'translations.en.title': regex },
              { slug: regex },
            ],
          },
        ];
      } else {
        Object.assign(query, ownerCondition);
      }
    } else if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { 'translations.hi.title': regex },
        { 'translations.en.title': regex },
        { slug: regex },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [articles, total] = await Promise.all([
      Article.find(query)
        .populate('category', 'name slug')
        .populate('author', 'name slug designation')
        .populate('createdBy', 'name email role')
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Article.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count: articles.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      articles,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Create article
 * @route POST /api/v1/admin/articles
 */
exports.createArticle = async (req, res, next) => {
  try {
    const validatedData = createArticleSchema.parse(req.body);

    // Sanitize HTML in translations
    if (validatedData.translations?.hi?.content) {
      validatedData.translations.hi.content = sanitizeHtml(validatedData.translations.hi.content, sanitizeOptions);
    }
    if (validatedData.translations?.en?.content) {
      validatedData.translations.en.content = sanitizeHtml(validatedData.translations.en.content, sanitizeOptions);
    }

    // Calculate reading time
    const readTimeMinutes = calculateReadTime(
      validatedData.translations?.hi?.content,
      validatedData.translations?.en?.content
    );

    // Determine publish date if publishing immediately
    let publishedAt = null;
    if (validatedData.status === 'PUBLISHED') {
      publishedAt = new Date();
    } else if (validatedData.status === 'SCHEDULED' && validatedData.scheduledAt) {
      publishedAt = new Date(validatedData.scheduledAt);
    }

    // Role check: Reporters cannot publish directly; they can only save DRAFT or submit PENDING_REVIEW
    if (req.user.role === 'REPORTER' && (validatedData.status === 'PUBLISHED' || validatedData.status === 'SCHEDULED')) {
      validatedData.status = 'PENDING_REVIEW';
    }

    const article = await Article.create({
      ...validatedData,
      readTimeMinutes,
      publishedAt,
      createdBy: req.user._id,
      updatedBy: req.user._id,
    });

    await logAudit({
      user: req.user,
      action: 'ARTICLE_CREATED',
      resource: 'Article',
      resourceId: article._id,
      details: { slug: article.slug, status: article.status },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Article created successfully',
      article,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update article
 * @route PUT /api/v1/admin/articles/:id
 */
exports.updateArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = updateArticleSchema.parse(req.body);

    const existingArticle = await Article.findById(id);
    if (!existingArticle) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    // Reporters can only edit their own draft or pending review articles
    if (req.user.role === 'REPORTER') {
      if (String(existingArticle.createdBy) !== String(req.user._id)) {
        return res.status(403).json({ success: false, message: 'Reporters can only edit their own articles' });
      }
      if (existingArticle.status === 'PUBLISHED') {
        return res.status(403).json({ success: false, message: 'Published articles can only be edited by Editors or Super Admins' });
      }
      if (validatedData.status === 'PUBLISHED') {
        validatedData.status = 'PENDING_REVIEW';
      }
    }

    // Sanitize HTML
    if (validatedData.translations?.hi?.content) {
      validatedData.translations.hi.content = sanitizeHtml(validatedData.translations.hi.content, sanitizeOptions);
    }
    if (validatedData.translations?.en?.content) {
      validatedData.translations.en.content = sanitizeHtml(validatedData.translations.en.content, sanitizeOptions);
    }

    // Calculate reading time
    const readTimeMinutes = calculateReadTime(
      validatedData.translations?.hi?.content || existingArticle.translations?.hi?.content,
      validatedData.translations?.en?.content || existingArticle.translations?.en?.content
    );

    // If changing to published
    if (validatedData.status === 'PUBLISHED' && !existingArticle.publishedAt) {
      validatedData.publishedAt = new Date();
    }

    // Track correction notice if article was already published and content changed materially
    if (existingArticle.status === 'PUBLISHED' && validatedData.correctionNotice?.hasCorrection) {
      validatedData.correctionNotice.updatedAt = new Date();
    }

    const updated = await Article.findByIdAndUpdate(
      id,
      {
        ...validatedData,
        readTimeMinutes,
        updatedBy: req.user._id,
      },
      { new: true, runValidators: true }
    );

    await logAudit({
      user: req.user,
      action: 'ARTICLE_UPDATED',
      resource: 'Article',
      resourceId: updated._id,
      details: { slug: updated.slug, status: updated.status },
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Article updated successfully',
      article: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete article
 * @route DELETE /api/v1/admin/articles/:id
 */
exports.deleteArticle = async (req, res, next) => {
  try {
    const { id } = req.params;

    const article = await Article.findById(id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    // Only EDITOR or SUPER_ADMIN can delete
    if (req.user.role === 'REPORTER') {
      return res.status(403).json({ success: false, message: 'Reporters cannot delete articles' });
    }

    await Article.findByIdAndDelete(id);

    await logAudit({
      user: req.user,
      action: 'ARTICLE_DELETED',
      resource: 'Article',
      resourceId: id,
      details: { slug: article.slug },
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Article deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

