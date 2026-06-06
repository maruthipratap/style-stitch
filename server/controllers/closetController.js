const Closet = require('../models/Closet');

/**
 * @desc    Get user's closet
 * @route   GET /api/closet
 * @access  Private
 */
const getCloset = async (req, res, next) => {
  try {
    let closet = await Closet.findOne({ userId: req.user._id });

    // Create empty closet if none exists
    if (!closet) {
      closet = await Closet.create({ userId: req.user._id, items: [], outfits: [] });
    }

    res.status(200).json({ success: true, data: closet });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add item to closet
 * @route   POST /api/closet/items
 * @access  Private
 */
const addItem = async (req, res, next) => {
  try {
    let closet = await Closet.findOne({ userId: req.user._id });
    if (!closet) {
      closet = await Closet.create({ userId: req.user._id, items: [], outfits: [] });
    }

    let imageUrl;
    if (req.file) {
      if (process.env.USE_CLOUDINARY === 'true') {
        const { uploadToCloudinary } = require('../config/cloudinary');
        const result = await uploadToCloudinary(req.file.buffer, 'stylestitch/closet');
        imageUrl = result.url;
      } else {
        imageUrl = `/uploads/closet/${req.file.filename}`;
      }
    } else if (req.body.imageUrl) {
      imageUrl = req.body.imageUrl;
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please provide an image',
      });
    }

    const newItem = {
      imageUrl,
      name: req.body.name,
      category: req.body.category || 'other',
      source: req.body.source || 'own',
      productId: req.body.productId || undefined,
      color: req.body.color || '',
      tags: req.body.tags || [],
    };

    closet.items.push(newItem);
    await closet.save();

    res.status(201).json({
      success: true,
      data: closet.items[closet.items.length - 1],
      message: 'Item added to closet',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Remove item from closet
 * @route   DELETE /api/closet/items/:itemId
 * @access  Private
 */
const removeItem = async (req, res, next) => {
  try {
    const closet = await Closet.findOne({ userId: req.user._id });
    if (!closet) {
      return res.status(404).json({ success: false, message: 'Closet not found' });
    }

    const itemIndex = closet.items.findIndex(
      (item) => item._id.toString() === req.params.itemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in closet' });
    }

    closet.items.splice(itemIndex, 1);
    await closet.save();

    res.status(200).json({ success: true, message: 'Item removed from closet' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create outfit from closet items
 * @route   POST /api/closet/outfits
 * @access  Private
 */
const createOutfit = async (req, res, next) => {
  try {
    const closet = await Closet.findOne({ userId: req.user._id });
    if (!closet) {
      return res.status(404).json({ success: false, message: 'Closet not found' });
    }

    const { name, items, occasion, notes } = req.body;

    // Validate all item IDs exist in closet
    for (const itemId of items) {
      const exists = closet.items.some((i) => i._id.toString() === itemId);
      if (!exists) {
        return res.status(400).json({
          success: false,
          message: `Item ${itemId} not found in your closet`,
        });
      }
    }

    closet.outfits.push({ name, items, occasion: occasion || '', notes: notes || '' });
    await closet.save();

    res.status(201).json({
      success: true,
      data: closet.outfits[closet.outfits.length - 1],
      message: 'Outfit created',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete outfit
 * @route   DELETE /api/closet/outfits/:outfitId
 * @access  Private
 */
const deleteOutfit = async (req, res, next) => {
  try {
    const closet = await Closet.findOne({ userId: req.user._id });
    if (!closet) {
      return res.status(404).json({ success: false, message: 'Closet not found' });
    }

    const outfitIndex = closet.outfits.findIndex(
      (o) => o._id.toString() === req.params.outfitId
    );

    if (outfitIndex === -1) {
      return res.status(404).json({ success: false, message: 'Outfit not found' });
    }

    closet.outfits.splice(outfitIndex, 1);
    await closet.save();

    res.status(200).json({ success: true, message: 'Outfit deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCloset, addItem, removeItem, createOutfit, deleteOutfit };
