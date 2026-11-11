const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema(
  {
    title: {
      hi: { type: String, required: true, trim: true },
      en: { type: String, required: true, trim: true },
    },
    description: {
      hi: { type: String, default: '' },
      en: { type: String, default: '' },
    },
    youtubeId: {
      type: String,
      required: [true, 'YouTube Video ID is required'],
      trim: true,
      index: true,
    },
    youtubeUrl: {
      type: String,
      default: '',
    },
    thumbnail: {
      type: String,
      default: '',
    },
    duration: {
      type: String,
      default: '',
    },
    playlist: {
      type: String,
      default: 'Prime Bulletin',
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    publishedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

videoSchema.index({ isFeatured: 1, publishedAt: -1 });

module.exports = mongoose.model('Video', videoSchema);

