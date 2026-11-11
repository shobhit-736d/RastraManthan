const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema(
  {
    name: {
      hi: { type: String, required: true, trim: true },
      en: { type: String, required: true, trim: true },
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    designation: {
      hi: { type: String, default: 'विशेष संवाददाता' },
      en: { type: String, default: 'Special Correspondent' },
    },
    bio: {
      hi: { type: String, default: '' },
      en: { type: String, default: '' },
    },
    avatar: {
      type: String,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    socialLinks: {
      twitter: { type: String, default: '' },
      youtube: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      instagram: { type: String, default: '' },
    },
    isStaff: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    userRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Author', authorSchema);

