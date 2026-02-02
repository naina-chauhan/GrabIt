const express = require('express');
const router = express.Router();
const {
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  getAllUsers
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

// Admin route - must be before other routes
router.get('/', protect, admin, getAllUsers);

router.post('/address', protect, addAddress);
router.put('/address/:id', protect, updateAddress);
router.delete('/address/:id', protect, deleteAddress);
router.put('/address/:id/default', protect, setDefaultAddress);

router.get('/wishlist', protect, getWishlist);
router.post('/wishlist/:productId', protect, addToWishlist);
router.delete('/wishlist/:productId', protect, removeFromWishlist);

module.exports = router;
