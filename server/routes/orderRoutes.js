const express = require('express');
const router = express.Router();
const { createOrder, verifyPayment, handleWebhook, getOrders, getOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { createOrderSchema, verifyPaymentSchema } = require('../utils/validators');

// Webhook (no auth — verified via Razorpay signature)
router.post('/webhook', handleWebhook);

// Private routes
router.post('/', protect, validate(createOrderSchema), createOrder);
router.post('/verify-payment', protect, validate(verifyPaymentSchema), verifyPayment);
router.get('/', protect, getOrders);
router.get('/:id', protect, getOrder);

module.exports = router;
