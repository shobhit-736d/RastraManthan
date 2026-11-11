const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      hi: {
        type: String,
        required: [true, 'Hindi category name is required'],
        trim: true,
      },
      en: {
        type: String,
        required: [true, 'English category name is required'],
        trim: true,
      },
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: {
      hi: { type: String, default: '' },
      en: { type: String, default: '' },
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    featuredImage: {
      type: String,
      default: '',
    },
    color: {
      type: String,
      default: '#B82025',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Category', categorySchema);

