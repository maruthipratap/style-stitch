const express = require('express');
const router = express.Router();
const { getCloset, addItem, removeItem, createOutfit, deleteOutfit } = require('../controllers/closetController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { addClosetItemSchema, createOutfitSchema } = require('../utils/validators');
const upload = require('../middleware/upload');

router.get('/', protect, getCloset);
router.post('/items', protect, upload.single('closet'), addItem);
router.delete('/items/:itemId', protect, removeItem);
router.post('/outfits', protect, validate(createOutfitSchema), createOutfit);
router.delete('/outfits/:outfitId', protect, deleteOutfit);

module.exports = router;
