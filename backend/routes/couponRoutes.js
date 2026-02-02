const express = require('express');
const router = express.Router();
const Coupon = require('../models/Coupon');
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');

router.post('/validate', protect, asyncHandler(async (req, res) => {
  const { code, totalAmount } = req.body;
  
  const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
  
  if (!coupon) {
    res.status(404);
    throw new Error('Invalid coupon code');
  }
  
  if (coupon.expiryDate < Date.now()) {
    res.status(400);
    throw new Error('Coupon has expired');
  }
  
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    res.status(400);
    throw new Error('Coupon usage limit reached');
  }
  
  if (totalAmount < coupon.minPurchase) {
    res.status(400);
    throw new Error(`Minimum purchase of $${coupon.minPurchase} required`);
  }
  
  let discount = 0;
  if (coupon.discountType === 'percentage') {
    discount = (totalAmount * coupon.discountValue) / 100;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  } else {
    discount = coupon.discountValue;
  }
  
  res.json({ discount, coupon });
}));

module.exports = router;
