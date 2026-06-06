const express = require('express');
const router = express.Router();
const { sendMessage, getSessions, getSession } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { chatMessageSchema } = require('../utils/validators');

router.post('/', protect, validate(chatMessageSchema), sendMessage);
router.get('/sessions', protect, getSessions);
router.get('/sessions/:id', protect, getSession);

module.exports = router;
