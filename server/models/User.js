const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    avatar: {
      type: String,
      default: '',
    },
    selfieUrl: {
      type: String,
      default: '',
    },
    bodyMeasurements: {
      height: { type: Number },
      weight: { type: Number },
      chest: { type: Number },
      waist: { type: Number },
      hips: { type: Number },
    },
    personalityProfile: {
      styleType: {
        type: String,
        enum: ['classic', 'bohemian', 'streetwear', 'minimalist', 'glamorous', 'sporty', 'vintage', ''],
        default: '',
      },
      favoriteColors: [String],
      preferredFit: {
        type: String,
        enum: ['slim', 'regular', 'oversized', ''],
        default: '',
      },
      quizCompleted: { type: Boolean, default: false },
      quizAnswers: { type: mongoose.Schema.Types.Mixed, default: {} },
    },
    tryOnCredits: {
      type: Number,
      default: 5,
    },
    subscription: {
      tier: {
        type: String,
        enum: ['free', 'pro', 'unlimited'],
        default: 'free',
      },
      expiresAt: { type: Date },
    },
    consentGiven: {
      type: Boolean,
      default: false,
    },
    consentDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
userSchema.methods.generateJWT = function () {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Remove sensitive fields from JSON output
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.__v;
  return user;
};

module.exports = mongoose.model('User', userSchema);
