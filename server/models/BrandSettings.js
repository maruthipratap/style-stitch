const mongoose = require('mongoose');

const brandSettingsSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      default: 'StyleStitch',
    },
    logo: {
      type: String,
      default: '',
    },
    tagline: {
      type: String,
      default: 'Stitch the Perfect Look on You',
    },
    primaryColor: {
      type: String,
      default: '#00B8A9',
    },
    accentColor: {
      type: String,
      default: '#FF6B5E',
    },
    bgLight: {
      type: String,
      default: '#F8F4F0',
    },
    bgDark: {
      type: String,
      default: '#1A1A1A',
    },
    surfaceLight: {
      type: String,
      default: '#FFFFFF',
    },
    surfaceDark: {
      type: String,
      default: '#2A2A2A',
    },
    textPrimary: {
      type: String,
      default: '#1A1A1A',
    },
    textSecondary: {
      type: String,
      default: '#6B7280',
    },
    fontHeading: {
      type: String,
      default: 'Outfit',
    },
    fontBody: {
      type: String,
      default: 'Inter',
    },
    customCSS: {
      type: String,
      default: '',
    },
    socialLinks: {
      instagram: { type: String, default: '' },
      twitter: { type: String, default: '' },
      facebook: { type: String, default: '' },
      tiktok: { type: String, default: '' },
    },
  },
  {
    timestamps: true,
  }
);

// Singleton pattern: always return or create a single document
brandSettingsSchema.statics.getSettings = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

module.exports = mongoose.model('BrandSettings', brandSettingsSchema);
