const Video = require('../models/Video');
const youtubeService = require('../services/youtubeService');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Get latest videos for RastraManthan TV
 * @route GET /api/v1/videos
 */
exports.getVideos = async (req, res, next) => {
  try {
    const { page = 1, limit = 8 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [videos, total, featured] = await Promise.all([
      Video.find()
        .sort({ isFeatured: -1, publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Video.countDocuments(),
      Video.findOne({ isFeatured: true }).lean(),
    ]);

    res.status(200).json({
      success: true,
      featured: featured || videos[0] || null,
      videos,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Create / add video
 * @route POST /api/v1/admin/videos
 */
exports.createVideo = async (req, res, next) => {
  try {
    const { title, description, youtubeId, youtubeUrl, thumbnail, playlist, isFeatured } = req.body;

    if (!youtubeId && !youtubeUrl) {
      return res.status(400).json({ success: false, message: 'YouTube ID or URL is required' });
    }

    let finalId = youtubeId;
    if (!finalId && youtubeUrl) {
      const match = youtubeUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
      finalId = match ? match[1] : '';
    }

    if (!finalId) {
      return res.status(400).json({ success: false, message: 'Could not extract valid YouTube Video ID' });
    }

    // If marked featured, unset other featured videos
    if (isFeatured) {
      await Video.updateMany({}, { isFeatured: false });
    }

    const video = await Video.create({
      title: title || { hi: 'राष्ट्र मंथन वीडियो बुलेटिन', en: 'RastraManthan Video Bulletin' },
      description: description || { hi: '', en: '' },
      youtubeId: finalId,
      youtubeUrl: `https://www.youtube.com/watch?v=${finalId}`,
      thumbnail: thumbnail || `https://img.youtube.com/vi/${finalId}/hqdefault.jpg`,
      playlist: playlist || 'Prime Bulletin',
      isFeatured: Boolean(isFeatured),
      createdBy: req.user._id,
    });

    await logAudit({
      user: req.user,
      action: 'VIDEO_ADDED',
      resource: 'Video',
      resourceId: video._id,
      req,
    });

    res.status(201).json({
      success: true,
      message: 'Video added successfully',
      video,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update video
 * @route PUT /api/v1/admin/videos/:id
 */
exports.updateVideo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isFeatured } = req.body;

    if (isFeatured) {
      await Video.updateMany({ _id: { $ne: id } }, { isFeatured: false });
    }

    const video = await Video.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Video updated successfully',
      video,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete video
 * @route DELETE /api/v1/admin/videos/:id
 */
exports.deleteVideo = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Video.findByIdAndDelete(id);

    await logAudit({
      user: req.user,
      action: 'VIDEO_DELETED',
      resource: 'Video',
      resourceId: id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Video deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Sync videos from YouTube Channel API
 * @route POST /api/v1/admin/videos/sync
 */
exports.syncYouTube = async (req, res, next) => {
  try {
    const result = await youtubeService.getLatestVideos(10);

    // If videos were fetched from YouTube API, persist/upsert them into database
    if (result.source === 'youtube_api' && Array.isArray(result.videos)) {
      for (const item of result.videos) {
        await Video.findOneAndUpdate(
          { youtubeId: item.youtubeId },
          {
            $setOnInsert: {
              title: item.title,
              description: item.description,
              youtubeId: item.youtubeId,
              youtubeUrl: item.youtubeUrl,
              thumbnail: item.thumbnail,
              publishedAt: item.publishedAt ? new Date(item.publishedAt) : new Date(),
              playlist: item.playlist || 'YouTube Broadcast',
              isFeatured: false,
              createdBy: req.user._id,
            },
          },
          { upsert: true, new: true }
        );
      }
    }

    res.status(200).json({
      success: true,
      message: `Sync completed (${result.source})`,
      result,
    });
  } catch (error) {
    next(error);
  }
};

