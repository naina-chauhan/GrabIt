const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');

const addAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  
  if (req.body.isDefault) {
    user.addresses.forEach(addr => addr.isDefault = false);
  }
  
  user.addresses.push(req.body);
  await user.save();
  
  res.status(201).json(user.addresses);
});

const updateAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.id);
  
  if (!address) {
    res.status(404);
    throw new Error('Address not found');
  }
  
  if (req.body.isDefault) {
    user.addresses.forEach(addr => addr.isDefault = false);
  }
  
  Object.assign(address, req.body);
  await user.save();
  
  res.json(user.addresses);
});

const deleteAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses.pull(req.params.id);
  await user.save();
  
  res.json({ message: 'Address removed' });
});

const setDefaultAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  
  user.addresses.forEach(addr => {
    addr.isDefault = addr._id.toString() === req.params.id;
  });
  
  await user.save();
  res.json(user.addresses);
});

const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.json(user.wishlist);
});

const addToWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const product = await Product.findById(req.params.productId);
  
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  
  if (!user.wishlist.includes(req.params.productId)) {
    user.wishlist.push(req.params.productId);
    await user.save();
  }
  
  res.json({ message: 'Added to wishlist' });
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.wishlist.pull(req.params.productId);
  await user.save();
  
  res.json({ message: 'Removed from wishlist' });
});

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

module.exports = {
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  getAllUsers
};
