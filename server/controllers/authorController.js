const Author = require('../models/Author');
const Article = require('../models/Article');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Get all active authors
 * @route GET /api/v1/authors
 */
exports.getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find({ isActive: true })
      .sort({ name: 1 })
      .lean();

    res.status(200).json({
      success: true,
      authors,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Get author by slug & their published articles
 * @route GET /api/v1/authors/:slug
 */
exports.getAuthorBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const author = await Author.findOne({ slug, isActive: true }).lean();

    if (!author) {
      return res.status(404).json({ success: false, message: 'Author not found' });
    }

    const articles = await Article.find({
      author: author._id,
      status: 'PUBLISHED',
      publishedAt: { $lte: new Date() },
    })
      .populate('category', 'name slug color')
      .sort({ publishedAt: -1 })
      .limit(10)
      .lean();

    res.status(200).json({
      success: true,
      author,
      articles,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all authors
 * @route GET /api/v1/admin/authors
 */
exports.getAdminAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().sort({ createdAt: -1 }).lean();

    const authorsWithCount = await Promise.all(
      authors.map(async (auth) => {
        const count = await Article.countDocuments({ author: auth._id });
        return { ...auth, articleCount: count };
      })
    );

    res.status(200).json({
      success: true,
      authors: authorsWithCount,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Create author
 * @route POST /api/v1/admin/authors
 */
exports.createAuthor = async (req, res, next) => {
  try {
    const author = await Author.create(req.body);

    await logAudit({
      user: req.user,
      action: 'AUTHOR_CREATED',
      resource: 'Author',
      resourceId: author._id,
      details: { name: author.name, slug: author.slug },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Author profile created',
      author,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update author
 * @route PUT /api/v1/admin/authors/:id
 */
exports.updateAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const author = await Author.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

    if (!author) {
      return res.status(404).json({ success: false, message: 'Author not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Author profile updated',
      author,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete author
 * @route DELETE /api/v1/admin/authors/:id
 */
exports.deleteAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const count = await Article.countDocuments({ author: id });
    if (count > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete author with ${count} assigned articles. Reassign or remove them first.`,
      });
    }

    await Author.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Author profile deleted',
    });
  } catch (error) {
    next(error);
  }
};

