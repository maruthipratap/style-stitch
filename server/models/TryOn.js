const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const tryOnSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    selfieUrl: {
      type: String,
      required: [true, 'Selfie URL is required'],
    },
    resultImageUrl: {
      type: String,
      default: '',
    },
    resultVideoUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending',
    },
    aiProvider: {
      type: String,
      enum: ['replicate', 'huggingface', 'together', 'mock'],
      default: 'mock',
    },
    promptUsed: {
      type: String,
      default: '',
    },
    processingTimeMs: {
      type: Number,
      default: 0,
    },
    errorMessage: {
      type: String,
      default: '',
    },
    // Sharing
    isPublic: {
      type: Boolean,
      default: false,
    },
    shareToken: {
      type: String,
      unique: true,
      sparse: true,
    },
    // Metadata
    pose: {
      type: String,
      enum: ['front', 'side', 'back', 'custom'],
      default: 'front',
    },
    lightingMatch: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Generate a share token before saving if sharing is enabled
tryOnSchema.pre('save', function (next) {
  if (this.isPublic && !this.shareToken) {
    this.shareToken = uuidv4().replace(/-/g, '').substring(0, 12);
  }
  next();
});

// Indexes
tryOnSchema.index({ userId: 1, createdAt: -1 });
tryOnSchema.index({ shareToken: 1 });
tryOnSchema.index({ status: 1 });

module.exports = mongoose.model('TryOn', tryOnSchema);
