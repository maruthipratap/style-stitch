const { z } = require('zod');

// ─── Auth Schemas ───────────────────────────────────────────────
const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .trim(),
  email: z.string().email('Invalid email address').toLowerCase().trim(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password cannot exceed 128 characters'),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase().trim(),
  password: z.string().min(1, 'Password is required'),
});

const updateProfileSchema = z.object({
  name: z.string().min(2).max(50).trim().optional(),
  bodyMeasurements: z
    .object({
      height: z.number().positive().optional(),
      weight: z.number().positive().optional(),
      chest: z.number().positive().optional(),
      waist: z.number().positive().optional(),
      hips: z.number().positive().optional(),
    })
    .optional(),
  personalityProfile: z
    .object({
      styleType: z
        .enum(['classic', 'bohemian', 'streetwear', 'minimalist', 'glamorous', 'sporty', 'vintage', ''])
        .optional(),
      favoriteColors: z.array(z.string()).optional(),
      preferredFit: z.enum(['slim', 'regular', 'oversized', '']).optional(),
      quizCompleted: z.boolean().optional(),
      quizAnswers: z.record(z.any()).optional(),
    })
    .optional(),
  consentGiven: z.boolean().optional(),
});

// ─── Product Schemas ────────────────────────────────────────────
const createProductSchema = z.object({
  name: z.string().min(2).max(120).trim(),
  description: z.string().min(10).max(2000),
  price: z.number().positive('Price must be positive'),
  originalPrice: z.number().positive().optional(),
  category: z.enum(['men', 'women', 'unisex', 'kids', 'accessories']),
  subcategory: z.enum([
    'tops', 'bottoms', 'dresses', 'outerwear', 'activewear',
    'formal', 'casual', 'shoes', 'bags', 'jewelry',
    'watches', 'sunglasses', 'hats', 'scarves', 'other',
  ]),
  garmentType: z.enum(['top', 'bottom', 'dress', 'outerwear', 'fullbody', 'accessory', 'footwear']),
  sizes: z
    .array(
      z.object({
        size: z.string(),
        stock: z.number().int().min(0).default(0),
      })
    )
    .optional(),
  colors: z
    .array(
      z.object({
        name: z.string(),
        hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
      })
    )
    .optional(),
  brand: z.string().trim().optional(),
  tags: z.array(z.string()).optional(),
  fabricType: z.string().optional(),
  tryOnCompatible: z.boolean().optional(),
  featured: z.boolean().optional(),
});

// ─── Order Schemas ──────────────────────────────────────────────
const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1, 'Product ID is required'),
        quantity: z.number().int().positive(),
        size: z.string().min(1),
        color: z.string().optional(),
      })
    )
    .min(1, 'At least one item is required'),
  shippingAddress: z.object({
    fullName: z.string().min(2),
    phone: z.string().min(10),
    line1: z.string().min(5),
    line2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().min(5),
    country: z.string().default('India'),
  }),
});

const verifyPaymentSchema = z.object({
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

// ─── Try-On Schemas ─────────────────────────────────────────────
const createTryOnSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  pose: z.enum(['front', 'side', 'back', 'custom']).default('front'),
  lightingMatch: z.boolean().default(true),
});

// ─── Closet Schemas ─────────────────────────────────────────────
const addClosetItemSchema = z.object({
  name: z.string().min(1).max(100).trim(),
  category: z.enum(['top', 'bottom', 'dress', 'outerwear', 'fullbody', 'accessory', 'footwear', 'other']).default('other'),
  source: z.enum(['own', 'store']).default('own'),
  productId: z.string().optional(),
  color: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const createOutfitSchema = z.object({
  name: z.string().min(1).max(100).trim(),
  items: z.array(z.string()).min(1, 'At least one item is required'),
  occasion: z.string().optional(),
  notes: z.string().optional(),
});

// ─── Chat Schema ────────────────────────────────────────────────
const chatMessageSchema = z.object({
  message: z.string().min(1, 'Message is required').max(2000),
  sessionId: z.string().optional(),
});

// ─── Brand Settings Schema ──────────────────────────────────────
const brandSettingsSchema = z.object({
  brandName: z.string().min(1).max(50).optional(),
  tagline: z.string().max(200).optional(),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  bgLight: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  bgDark: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  surfaceLight: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  surfaceDark: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  fontHeading: z.string().optional(),
  fontBody: z.string().optional(),
  customCSS: z.string().max(5000).optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  createProductSchema,
  createOrderSchema,
  verifyPaymentSchema,
  createTryOnSchema,
  addClosetItemSchema,
  createOutfitSchema,
  chatMessageSchema,
  brandSettingsSchema,
};
