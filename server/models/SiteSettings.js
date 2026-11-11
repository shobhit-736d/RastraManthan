const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    siteName: {
      hi: { type: String, default: 'राष्ट्र मंथन' },
      en: { type: String, default: 'RastraManthan' },
    },
    tagline: {
      hi: { type: String, default: 'देश की बात, निष्पक्ष अंदाज़।' },
      en: { type: String, default: 'News That Matters. Perspectives That Count.' },
    },
    aboutText: {
      hi: {
        type: String,
        default: 'राष्ट्र मंथन भारत का एक प्रमुख डिजिटल समाचार एवं वैचारिक मंच है जो जनहित, राष्ट्रहित और निष्पक्ष पत्रकारिता को समर्पित है।',
      },
      en: {
        type: String,
        default: 'RastraManthan is a premier digital news and analytical platform committed to unbiased journalism, national interest, and public accountability.',
      },
    },
    contactEmail: { type: String, default: 'editor@rastramanthan.com' },
    contactPhone: { type: String, default: '+91 11 2345 6789' },
    address: {
      type: String,
      default: 'RastraManthan Media Bhawan, Press Enclave, New Delhi - 110001, India',
    },
    socialLinks: {
      youtube: { type: String, default: 'https://youtube.com/@rastramanthan' },
      twitter: { type: String, default: 'https://twitter.com/rastramanthan' },
      facebook: { type: String, default: 'https://facebook.com/rastramanthan' },
      instagram: { type: String, default: 'https://instagram.com/rastramanthan' },
      whatsappChannel: { type: String, default: 'https://whatsapp.com/channel/rastramanthan' },
      telegram: { type: String, default: 'https://t.me/rastramanthan' },
    },
    youtubeChannelId: {
      type: String,
      default: '',
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
    breakingNewsEnabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);

