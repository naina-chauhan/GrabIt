const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');

const createReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const productId = req.params.productId;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const hasPurchased = await Order.findOne({
    user: req.user._id,
    'orderItems.product': productId,
    status: 'delivered'
  });

  if (!hasPurchased) {
    res.status(400);
    throw new Error('You can only review products you have purchased');
  }

  const existingReview = await Review.findOne({ product: productId, user: req.user._id });
  if (existingReview) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  const review = await Review.create({
    product: productId,
    user: req.user._id,
    rating,
    comment
  });

  res.status(201).json(review);
});

const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId, isApproved: true })
    .populate('user', 'name')
    .sort({ createdAt: -1 });

  res.json(reviews);
});

module.exports = {
  createReview,
  getProductReviews
};
