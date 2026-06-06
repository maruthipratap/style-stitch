const express = require('express');
const router = express.Router();
const { getStats, getUsers, getBrandSettings, updateBrandSettings } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { brandSettingsSchema } = require('../utils/validators');
const upload = require('../middleware/upload');

// Brand settings — public GET (frontend needs it on load)
router.get('/brand', getBrandSettings);

// Admin-only routes
router.get('/stats', protect, adminOnly, getStats);
router.get('/users', protect, adminOnly, getUsers);
router.put('/brand', protect, adminOnly, upload.single('brand'), validate(brandSettingsSchema), updateBrandSettings);

module.exports = router;
