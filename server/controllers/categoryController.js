const Category = require('../models/Category');
const Article = require('../models/Article');
const { categorySchema } = require('../validators/categoryValidator');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Get all active categories
 * @route GET /api/v1/categories
 */
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Get category by slug + recent articles in this category
 * @route GET /api/v1/categories/:slug/articles
 */
exports.getCategoryArticles = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { page = 1, limit = 12 } = req.query;

    const category = await Category.findOne({ slug, isActive: true }).lean();
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    const skip = (Number(page) - 1) * Number(limit);
    const query = {
      category: category._id,
      status: 'PUBLISHED',
      publishedAt: { $lte: new Date() },
    };

    const [articles, total] = await Promise.all([
      Article.find(query)
        .populate('author', 'name slug avatar designation')
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Article.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      category,
      articles,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all categories including inactive
 * @route GET /api/v1/admin/categories
 */
exports.getAdminCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, createdAt: 1 }).lean();

    // Attach article counts
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Article.countDocuments({ category: cat._id });
        return { ...cat, articleCount: count };
      })
    );

    res.status(200).json({
      success: true,
      categories: categoriesWithCount,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Create category
 * @route POST /api/v1/admin/categories
 */
exports.createCategory = async (req, res, next) => {
  try {
    const validatedData = categorySchema.parse(req.body);

    const category = await Category.create(validatedData);

    await logAudit({
      user: req.user,
      action: 'CATEGORY_CREATED',
      resource: 'Category',
      resourceId: category._id,
      details: { slug: category.slug, name: category.name },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update category
 * @route PUT /api/v1/admin/categories/:id
 */
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = categorySchema.partial().parse(req.body);

    const category = await Category.findByIdAndUpdate(id, validatedData, {
      new: true,
      runValidators: true,
    });

    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    await logAudit({
      user: req.user,
      action: 'CATEGORY_UPDATED',
      resource: 'Category',
      resourceId: category._id,
      details: { slug: category.slug },
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete category
 * @route DELETE /api/v1/admin/categories/:id
 */
exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const count = await Article.countDocuments({ category: id });
    if (count > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category because it contains ${count} articles. Move or delete them first.`,
      });
    }

    await Category.findByIdAndDelete(id);

    await logAudit({
      user: req.user,
      action: 'CATEGORY_DELETED',
      resource: 'Category',
      resourceId: id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

