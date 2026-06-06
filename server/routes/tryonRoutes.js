const express = require('express');
const router = express.Router();
const { createTryOn, getTryOn, getTryOnHistory, getSharedTryOn, shareTryOn } = require('../controllers/tryonController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { createTryOnSchema } = require('../utils/validators');
const { tryOnLimiter } = require('../middleware/rateLimiter');

// Public: shared try-on
router.get('/share/:shareToken', getSharedTryOn);

// Private routes
router.post('/', protect, tryOnLimiter, validate(createTryOnSchema), createTryOn);
router.get('/user/history', protect, getTryOnHistory);
router.get('/:id', protect, getTryOn);
router.post('/:id/share', protect, shareTryOn);

module.exports = router;
