const express = require('express');
const router = express.Router();
const {
  getCategories,
  getCategoryById,
  getSubCategories,
  createCategory,
  deleteCategory,
  updateCategory
} = require('../controllers/categoryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(getCategories)
  .post(protect, admin, createCategory);

router.route('/:id')
  .get(getCategoryById)
  .put(protect, admin, updateCategory)
  .delete(protect, admin, deleteCategory);

router.get('/:id/subcategories', getSubCategories);

module.exports = router;
