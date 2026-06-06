const User = require('../models/User');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists',
      });
    }

    // Create user
    const user = await User.create({ name, email, password });

    // Generate JWT and set cookie
    sendTokenResponse(user, 201, res, 'Registration successful');
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user and include password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    sendTokenResponse(user, 200, res, 'Login successful');
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Logout user — clear cookie
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = async (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 5 * 1000), // Expires in 5 seconds
    httpOnly: true,
    sameSite: 'lax',
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
};

/**
 * @desc    Update user profile
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['name', 'bodyMeasurements', 'personalityProfile', 'consentGiven'];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // If consent is given, record the date
    if (updates.consentGiven) {
      updates.consentDate = new Date();
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: user,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Upload selfie
 * @route   POST /api/auth/selfie
 * @access  Private
 */
const uploadSelfie = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a selfie image',
      });
    }

    let selfieUrl;

    if (process.env.USE_CLOUDINARY === 'true') {
      const { uploadToCloudinary } = require('../config/cloudinary');
      const result = await uploadToCloudinary(req.file.buffer, 'stylestitch/selfies');
      selfieUrl = result.url;
    } else {
      // Local storage — construct URL
      selfieUrl = `/uploads/selfie/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { selfieUrl },
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: { selfieUrl: user.selfieUrl },
      message: 'Selfie uploaded successfully',
    });
  } catch (error) {
    next(error);
  }
};

// ─── Helper: Send JWT in HTTP-only cookie ───────────────────────
const sendTokenResponse = (user, statusCode, res, message) => {
  const token = user.generateJWT();

  const cookieExpireDays = parseInt(process.env.JWT_COOKIE_EXPIRE || '7', 10);
  const options = {
    expires: new Date(Date.now() + cookieExpireDays * 24 * 60 * 60 * 1000),
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  };

  res.status(statusCode).cookie('token', token, options).json({
    success: true,
    message,
    data: user,
    token, // Also send token in body for mobile/API clients
  });
};

module.exports = { register, login, logout, getMe, updateProfile, uploadSelfie };
