const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const TryOn = require('../models/TryOn');
const BrandSettings = require('../models/BrandSettings');

/**
 * @desc    Get admin dashboard statistics
 * @route   GET /api/admin/stats
 * @access  Admin
 */
const getStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalTryOns,
      recentOrders,
      revenueResult,
    ] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      TryOn.countDocuments(),
      Order.find({ paymentStatus: 'paid' }).sort('-createdAt').limit(5).select('totalAmount createdAt orderStatus'),
      Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } },
      ]),
    ]);

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    // Get try-on stats by status
    const tryOnStats = await TryOn.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Get user growth (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const newUsersThisWeek = await User.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalTryOns,
        totalRevenue,
        newUsersThisWeek,
        recentOrders,
        tryOnStats: tryOnStats.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {}),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all users (admin)
 * @route   GET /api/admin/users
 * @access  Admin
 */
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(100, parseInt(limit, 10));

    const [users, total] = await Promise.all([
      User.find()
        .sort('-createdAt')
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .select('-password'),
      User.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      data: users,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get brand settings
 * @route   GET /api/admin/brand
 * @access  Public (used by frontend on load)
 */
const getBrandSettings = async (req, res, next) => {
  try {
    const settings = await BrandSettings.getSettings();
    res.status(200).json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update brand settings
 * @route   PUT /api/admin/brand
 * @access  Admin
 */
const updateBrandSettings = async (req, res, next) => {
  try {
    let settings = await BrandSettings.getSettings();

    const allowedFields = [
      'brandName', 'tagline', 'primaryColor', 'accentColor',
      'bgLight', 'bgDark', 'surfaceLight', 'surfaceDark',
      'fontHeading', 'fontBody', 'customCSS', 'socialLinks',
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        settings[field] = req.body[field];
      }
    }

    // Handle logo upload
    if (req.file) {
      if (process.env.USE_CLOUDINARY === 'true') {
        const { uploadToCloudinary } = require('../config/cloudinary');
        const result = await uploadToCloudinary(req.file.buffer, 'stylestitch/brand');
        settings.logo = result.url;
      } else {
        settings.logo = `/uploads/brand/${req.file.filename}`;
      }
    }

    await settings.save();

    res.status(200).json({
      success: true,
      data: settings,
      message: 'Brand settings updated',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getUsers, getBrandSettings, updateBrandSettings };
