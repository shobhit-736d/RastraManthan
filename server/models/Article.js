const mongoose = require('mongoose');

const translationSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: '' },
    subtitle: { type: String, trim: true, default: '' },
    excerpt: { type: String, trim: true, default: '' },
    content: { type: String, default: '' }, // HTML rich text from TipTap
    metaTitle: { type: String, trim: true, default: '' },
    metaDescription: { type: String, trim: true, default: '' },
    isComplete: { type: Boolean, default: false },
  },
  { _id: false }
);

const articleSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
      index: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: [true, 'Author is required'],
      index: true,
    },
    status: {
      type: String,
      enum: ['DRAFT', 'PENDING_REVIEW', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED'],
      default: 'DRAFT',
      index: true,
    },
    primaryLanguage: {
      type: String,
      enum: ['hi', 'en', 'both'],
      default: 'hi',
    },
    translations: {
      hi: { type: translationSchema, default: () => ({}) },
      en: { type: translationSchema, default: () => ({}) },
    },
    featuredImage: {
      type: String,
      default: '',
    },
    imageCaption: {
      hi: { type: String, default: '' },
      en: { type: String, default: '' },
    },
    imageCredit: {
      hi: { type: String, default: '' },
      en: { type: String, default: '' },
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    isBreaking: {
      type: Boolean,
      default: false,
      index: true,
    },
    isLeadStory: {
      type: Boolean,
      default: false,
      index: true,
    },
    isTrending: {
      type: Boolean,
      default: false,
      index: true,
    },
    isEditorPick: {
      type: Boolean,
      default: false,
      index: true,
    },
    isDemoContent: {
      type: Boolean,
      default: false,
      index: true,
    },
    viewsCount: {
      type: Number,
      default: 0,
      index: true,
    },
    readTimeMinutes: {
      type: Number,
      default: 3,
    },
    youtubeVideoId: {
      type: String,
      default: '',
    },
    location: {
      hi: { type: String, default: 'नई दिल्ली' },
      en: { type: String, default: 'New Delhi' },
    },
    publishedAt: {
      type: Date,
      index: true,
    },
    scheduledAt: {
      type: Date,
      index: true,
    },
    correctionNotice: {
      hasCorrection: { type: Boolean, default: false },
      updatedAt: { type: Date },
      text: {
        hi: { type: String, default: '' },
        en: { type: String, default: '' },
      },
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Compound text index for bilingual search
articleSchema.index({
  'translations.hi.title': 'text',
  'translations.hi.excerpt': 'text',
  'translations.hi.content': 'text',
  'translations.en.title': 'text',
  'translations.en.excerpt': 'text',
  'translations.en.content': 'text',
  tags: 'text',
});

// Common compound query index
articleSchema.index({ status: 1, publishedAt: -1 });
articleSchema.index({ category: 1, status: 1, publishedAt: -1 });

module.exports = mongoose.model('Article', articleSchema);

