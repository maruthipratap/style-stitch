const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [120, 'Name cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price cannot be negative'],
    },
    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: '' },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['men', 'women', 'unisex', 'kids', 'accessories'],
    },
    subcategory: {
      type: String,
      required: [true, 'Subcategory is required'],
      enum: [
        'tops', 'bottoms', 'dresses', 'outerwear', 'activewear',
        'formal', 'casual', 'shoes', 'bags', 'jewelry',
        'watches', 'sunglasses', 'hats', 'scarves', 'other',
      ],
    },
    garmentType: {
      type: String,
      enum: ['top', 'bottom', 'dress', 'outerwear', 'fullbody', 'accessory', 'footwear'],
      required: true,
    },
    sizes: [
      {
        size: { type: String, required: true },
        stock: { type: Number, default: 0, min: 0 },
      },
    ],
    colors: [
      {
        name: { type: String, required: true },
        hex: { type: String, required: true },
      },
    ],
    brand: {
      type: String,
      trim: true,
      default: 'StyleStitch',
    },
    tags: [String],
    fabricType: {
      type: String,
      default: 'cotton',
    },
    tryOnCompatible: {
      type: Boolean,
      default: true,
    },
    tryOnImageUrl: {
      type: String,
      default: '',
    },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: discount percentage
productSchema.virtual('discountPercent').get(function () {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

// Virtual: total stock across all sizes
productSchema.virtual('totalStock').get(function () {
  return this.sizes.reduce((sum, s) => sum + s.stock, 0);
});

// Index for search and filtering
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, subcategory: 1 });
productSchema.index({ price: 1 });
productSchema.index({ featured: 1, isActive: 1 });

module.exports = mongoose.model('Product', productSchema);
