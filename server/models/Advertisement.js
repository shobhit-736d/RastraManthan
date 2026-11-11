const mongoose = require('mongoose');

const advertisementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Ad campaign title is required'],
      trim: true,
    },
    placement: {
      type: String,
      enum: ['header_top', 'home_banner', 'sidebar', 'in_article', 'footer'],
      required: true,
      index: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Ad creative image URL is required'],
    },
    destinationUrl: {
      type: String,
      required: [true, 'Ad destination URL is required'],
    },
    sponsorName: {
      type: String,
      default: '',
    },
    displayOrder: {
      type: Number,
      default: 0,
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
      index: true,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    clickCount: {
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

advertisementSchema.index({ placement: 1, isActive: 1, startsAt: 1, endsAt: 1 });

module.exports = mongoose.model('Advertisement', advertisementSchema);

