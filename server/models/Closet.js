const mongoose = require('mongoose');

const closetItemSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, 'Item image is required'],
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['top', 'bottom', 'dress', 'outerwear', 'fullbody', 'accessory', 'footwear', 'other'],
      default: 'other',
    },
    source: {
      type: String,
      enum: ['own', 'store'],
      default: 'own',
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
    color: { type: String, default: '' },
    tags: [String],
  },
  { timestamps: true }
);

const outfitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Outfit name is required'],
      trim: true,
    },
    items: [
      {
        type: mongoose.Schema.Types.ObjectId,
      },
    ],
    occasion: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const closetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [closetItemSchema],
    outfits: [outfitSchema],
  },
  {
    timestamps: true,
  }
);

// Index
closetSchema.index({ userId: 1 });

module.exports = mongoose.model('Closet', closetSchema);
