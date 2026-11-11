const fs = require('fs');
const path = require('path');
const Media = require('../models/Media');
const { cloudinary, isConfigured: isCloudinaryConfigured } = require('../config/cloudinary');
const { logAudit } = require('../services/auditService');

/**
 * @desc Admin: Upload image (Cloudinary or local storage)
 * @route POST /api/v1/admin/media/upload
 */
exports.uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { title = '', altText = '', caption = '' } = req.body;
    let url = '';
    let publicId = '';
    let storageType = 'local';
    let width = null;
    let height = null;

    if (isCloudinaryConfigured) {
      try {
        const uploadResult = await cloudinary.uploader.upload(req.file.path, {
          folder: 'rastramanthan/media',
          use_filename: true,
          unique_filename: true,
          resource_type: 'image',
        });
        url = uploadResult.secure_url;
        publicId = uploadResult.public_id;
        storageType = 'cloudinary';
        width = uploadResult.width;
        height = uploadResult.height;

        // Clean up temporary local file after successful upload to Cloudinary
        try {
          fs.unlinkSync(req.file.path);
        } catch (unlinkErr) {}
      } catch (cloudErr) {
        console.error('[Cloudinary Upload Error]', cloudErr.message);
        // Fall back to local URL
        url = `/uploads/${req.file.filename}`;
      }
    } else {
      url = `/uploads/${req.file.filename}`;
    }

    const media = await Media.create({
      title: title || req.file.originalname,
      altText: altText || title || req.file.originalname,
      caption,
      url,
      publicId,
      storageType,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
      width,
      height,
      uploader: req.user._id,
    });

    await logAudit({
      user: req.user,
      action: 'MEDIA_UPLOADED',
      resource: 'Media',
      resourceId: media._id,
      details: { url: media.url, storageType: media.storageType },
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Media uploaded successfully',
      media,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all uploaded media
 * @route GET /api/v1/admin/media
 */
exports.getMedia = async (req, res, next) => {
  try {
    const { page = 1, limit = 24, search } = req.query;
    const query = {};

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [{ title: regex }, { altText: regex }, { caption: regex }];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [media, total] = await Promise.all([
      Media.find(query)
        .populate('uploader', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Media.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count: media.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      media,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete media item
 * @route DELETE /api/v1/admin/media/:id
 */
exports.deleteMedia = async (req, res, next) => {
  try {
    const { id } = req.params;
    const media = await Media.findById(id);

    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found' });
    }

    if (media.storageType === 'cloudinary' && media.publicId && isCloudinaryConfigured) {
      try {
        await cloudinary.uploader.destroy(media.publicId);
      } catch (err) {
        console.error('[Cloudinary Destroy Error]', err.message);
      }
    } else if (media.storageType === 'local' && media.url.startsWith('/uploads/')) {
      const filename = path.basename(media.url);
      const filePath = path.join(__dirname, '../uploads', filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (err) {}
      }
    }

    await Media.findByIdAndDelete(id);

    await logAudit({
      user: req.user,
      action: 'MEDIA_DELETED',
      resource: 'Media',
      resourceId: id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Media deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

