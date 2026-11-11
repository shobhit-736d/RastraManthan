const axios = require('axios');
const Video = require('../models/Video');
const SiteSettings = require('../models/SiteSettings');

// In-memory cache for YouTube API queries (TTL: 1 hour)
let cache = {
  data: null,
  lastFetched: 0,
};
const CACHE_TTL_MS = 60 * 60 * 1000;

class YouTubeService {
  /**
   * Fetches latest videos from YouTube API or database fallback
   */
  async getLatestVideos(limit = 6) {
    const apiKey = process.env.YOUTUBE_API_KEY;
    let channelId = process.env.YOUTUBE_CHANNEL_ID;

    // Check SiteSettings if channelId is not set in environment
    if (!channelId) {
      try {
        const settings = await SiteSettings.findOne().lean();
        if (settings?.youtubeChannelId) {
          channelId = settings.youtubeChannelId;
        }
      } catch (e) {}
    }

    // Check if real YouTube API credentials exist
    if (apiKey && channelId) {
      try {
        const now = Date.now();
        if (cache.data && now - cache.lastFetched < CACHE_TTL_MS) {
          return { source: 'youtube_cached', videos: cache.data.slice(0, limit) };
        }

        const response = await axios.get(
          'https://www.googleapis.com/youtube/v3/search',
          {
            params: {
              key: apiKey,
              channelId: channelId,
              part: 'snippet',
              order: 'date',
              maxResults: limit,
              type: 'video',
            },
            timeout: 5000,
          }
        );

        const videos = response.data.items.map((item) => ({
          youtubeId: item.id.videoId,
          youtubeUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
          title: {
            hi: item.snippet.title,
            en: item.snippet.title,
          },
          description: {
            hi: item.snippet.description,
            en: item.snippet.description,
          },
          thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
          publishedAt: item.snippet.publishedAt,
          playlist: 'YouTube Live & Uploads',
          isFeatured: false,
        }));

        cache.data = videos;
        cache.lastFetched = now;

        return { source: 'youtube_api', videos };
      } catch (err) {
        console.warn(`[YouTube API Warning] Failed to fetch live channel videos (${err.message}). Falling back to CMS videos.`);
      }
    }

    // Fallback: Fetch curated videos from MongoDB CMS database
    const dbVideos = await Video.find()
      .sort({ isFeatured: -1, publishedAt: -1 })
      .limit(limit)
      .lean();

    return {
      source: 'database',
      videos: dbVideos,
    };
  }
}

module.exports = new YouTubeService();

