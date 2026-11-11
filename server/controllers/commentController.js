const Comment = require('../models/Comment');
const sanitizeHtml = require('sanitize-html');

/**
 * @desc Public: Get approved comments for an article
 * @route GET /api/v1/articles/:id/comments
 */
exports.getCommentsForArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const comments = await Comment.find({ article: id, status: 'approved' })
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      comments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Post comment on an article
 * @route POST /api/v1/articles/:id/comments
 */
exports.postComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { authorName, authorEmail, content, parentComment } = req.body;

    if (!authorName || !authorEmail || !content) {
      return res.status(400).json({ success: false, message: 'Name, email, and comment content are required' });
    }

    const cleanContent = sanitizeHtml(content, {
      allowedTags: [],
      allowedAttributes: {},
    });

    const comment = await Comment.create({
      article: id,
      authorName: authorName.trim(),
      authorEmail: authorEmail.trim().toLowerCase(),
      content: cleanContent,
      parentComment: parentComment || null,
      status: 'approved', // Auto-approved for lively engagement
    });

    res.status(201).json({
      success: true,
      message: 'Your comment has been submitted.',
      comment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all comments for moderation
 * @route GET /api/v1/admin/comments
 */
exports.getAdminComments = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 30 } = req.query;
    const query = {};
    if (status) query.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const [comments, total] = await Promise.all([
      Comment.find(query)
        .populate('article', 'slug translations')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Comment.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      comments,
      total,
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update comment status (approve/reject)
 * @route PATCH /api/v1/admin/comments/:id/status
 */
exports.updateCommentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const comment = await Comment.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json({
      success: true,
      message: `Comment status updated to ${status}`,
      comment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete comment
 * @route DELETE /api/v1/admin/comments/:id
 */
exports.deleteComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Comment.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

