const TryOn = require('../models/TryOn');
const Product = require('../models/Product');
const User = require('../models/User');
const { runTryOn } = require('../utils/aiService');

/**
 * @desc    Initiate virtual try-on
 * @route   POST /api/tryon
 * @access  Private
 */
const createTryOn = async (req, res, next) => {
  try {
    const { productId, pose, lightingMatch } = req.body;
    const userId = req.user._id;

    // Check try-on credits
    const user = await User.findById(userId);
    if (user.tryOnCredits <= 0 && user.subscription.tier === 'free') {
      return res.status(403).json({
        success: false,
        message: 'No try-on credits remaining. Upgrade to Pro for unlimited try-ons.',
      });
    }

    // Check if user has a selfie
    if (!user.selfieUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a selfie first before trying on clothes.',
      });
    }

    // Get product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (!product.tryOnCompatible) {
      return res.status(400).json({
        success: false,
        message: 'This product does not support virtual try-on.',
      });
    }

    // Get garment image URL
    const garmentImageUrl =
      product.tryOnImageUrl || (product.images.length > 0 ? product.images[0].url : '');

    // Create try-on record
    const tryOn = await TryOn.create({
      userId,
      productId,
      selfieUrl: user.selfieUrl,
      status: 'processing',
      aiProvider: process.env.AI_PROVIDER || 'mock',
      pose: pose || 'front',
      lightingMatch: lightingMatch !== false,
    });

    // Call AI service
    const result = await runTryOn(user.selfieUrl, garmentImageUrl, {
      garmentType: product.garmentType,
      fabricType: product.fabricType,
      pose: pose || 'front',
    });

    if (result.success) {
      tryOn.resultImageUrl = result.resultImageUrl;
      tryOn.resultVideoUrl = result.resultVideoUrl || '';
      tryOn.promptUsed = result.prompt;
      tryOn.processingTimeMs = result.processingTimeMs;
      tryOn.status = 'completed';
    } else {
      tryOn.status = 'failed';
      tryOn.errorMessage = result.error || 'AI processing failed';
    }

    await tryOn.save();

    // Deduct credit for free users
    if (user.subscription.tier === 'free' && result.success) {
      user.tryOnCredits = Math.max(0, user.tryOnCredits - 1);
      await user.save();
    }

    res.status(201).json({
      success: true,
      data: tryOn,
      creditsRemaining: user.tryOnCredits,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get try-on result by ID
 * @route   GET /api/tryon/:id
 * @access  Private
 */
const getTryOn = async (req, res, next) => {
  try {
    const tryOn = await TryOn.findById(req.params.id)
      .populate('productId', 'name images price');

    if (!tryOn) {
      return res.status(404).json({ success: false, message: 'Try-on not found' });
    }

    // Only allow owner or admin to view
    if (tryOn.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.status(200).json({ success: true, data: tryOn });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's try-on history
 * @route   GET /api/tryon/user/history
 * @access  Private
 */
const getTryOnHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10)));

    const [tryOns, total] = await Promise.all([
      TryOn.find({ userId: req.user._id })
        .populate('productId', 'name images price')
        .sort('-createdAt')
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      TryOn.countDocuments({ userId: req.user._id }),
    ]);

    res.status(200).json({
      success: true,
      data: tryOns,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get shared try-on (public)
 * @route   GET /api/tryon/share/:shareToken
 * @access  Public
 */
const getSharedTryOn = async (req, res, next) => {
  try {
    const tryOn = await TryOn.findOne({
      shareToken: req.params.shareToken,
      isPublic: true,
    }).populate('productId', 'name images price brand');

    if (!tryOn) {
      return res.status(404).json({ success: false, message: 'Shared try-on not found' });
    }

    res.status(200).json({ success: true, data: tryOn });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Generate share link for a try-on
 * @route   POST /api/tryon/:id/share
 * @access  Private
 */
const shareTryOn = async (req, res, next) => {
  try {
    const tryOn = await TryOn.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!tryOn) {
      return res.status(404).json({ success: false, message: 'Try-on not found' });
    }

    tryOn.isPublic = true;
    await tryOn.save(); // Pre-save hook generates shareToken

    const shareUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/shared/${tryOn.shareToken}`;

    res.status(200).json({
      success: true,
      data: { shareToken: tryOn.shareToken, shareUrl },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTryOn, getTryOn, getTryOnHistory, getSharedTryOn, shareTryOn };
