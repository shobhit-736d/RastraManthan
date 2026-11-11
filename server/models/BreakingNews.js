const mongoose = require('mongoose');

const breakingNewsSchema = new mongoose.Schema(
  {
    title: {
      hi: {
        type: String,
        required: [true, 'Hindi breaking news headline is required'],
        trim: true,
      },
      en: {
        type: String,
        required: [true, 'English breaking news headline is required'],
        trim: true,
      },
    },
    destinationArticle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Article',
    },
    linkUrl: {
      type: String,
      default: '',
    },
    priority: {
      type: Number,
      default: 1, // Higher priority appears first
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    startsAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    endsAt: {
      type: Date,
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

// Query index for active breaking news within time window
breakingNewsSchema.index({ isActive: 1, startsAt: 1, endsAt: 1, priority: -1 });

module.exports = mongoose.model('BreakingNews', breakingNewsSchema);

