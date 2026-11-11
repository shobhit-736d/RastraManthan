const mongoose = require('mongoose');

const articleViewSchema = new mongoose.Schema(
  {
    article: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Article',
      required: true,
      index: true,
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true,
      index: true,
    },
    viewerHash: {
      type: String, // hash of IP + user agent + date
      required: true,
      index: true,
    },
    language: {
      type: String,
      enum: ['hi', 'en'],
      default: 'hi',
    },
    referrer: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate counts per visitor per article per day
articleViewSchema.index({ article: 1, date: 1, viewerHash: 1 }, { unique: true });

module.exports = mongoose.model('ArticleView', articleViewSchema);

