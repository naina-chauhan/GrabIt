const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Category = require('../models/Category');

const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 100;
  const skip = (page - 1) * limit;

  const query = { isActive: true };

  if (req.query.search) {
    query.$text = { $search: req.query.search };
  }

  if (req.query.category) {
    // Find category by name
    const category = await Category.findOne({ name: req.query.category });
    if (category) {
      query.category = category._id;
    }
  }

  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
  }

  if (req.query.minRating) {
    query.rating = { $gte: Number(req.query.minRating) };
  }

  const sort = {};
  if (req.query.sort === 'price-asc') sort.price = 1;
  else if (req.query.sort === 'price-desc') sort.price = -1;
  else if (req.query.sort === 'rating') sort.rating = -1;
  else if (req.query.sort === 'newest') sort.createdAt = -1;
  else sort.createdAt = -1;

  const products = await Product.find(query)
    .populate('category', 'name')
    .sort(sort)
    .limit(limit)
    .skip(skip);

  const count = await Product.countDocuments(query);

  res.json({
    products,
    page,
    pages: Math.ceil(count / limit),
    total: count
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate('category', 'name')
    .populate('subCategory', 'name');

  if (product && product.isActive) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true })
    .populate('category', 'name')
    .populate('subCategory', 'name');

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true, isActive: true })
    .populate('category', 'name')
    .limit(8);
  res.json(products);
});

const getRelatedProducts = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const related = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
    isActive: true
  })
    .populate('category', 'name')
    .limit(4);

  res.json(related);
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category, images } = req.body;

  if (!name || !price || !stock || !category) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const product = await Product.create({
    name,
    description,
    price,
    stock,
    category,
    images: images || [],
    slug: name.toLowerCase().replace(/\s+/g, '-')
  });

  const populatedProduct = await Product.findById(product._id).populate('category', 'name');
  res.status(201).json(populatedProduct);
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category, images } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  product.name = name || product.name;
  product.description = description || product.description;
  product.price = price || product.price;
  product.stock = stock !== undefined ? stock : product.stock;
  product.category = category || product.category;
  product.images = images || product.images;
  
  if (name && name !== product.name) {
    product.slug = name.toLowerCase().replace(/\s+/g, '-');
  }

  const updatedProduct = await product.save();
  const populatedProduct = await Product.findById(updatedProduct._id).populate('category', 'name');
  
  res.json(populatedProduct);
});

module.exports = {
  getProducts,
  getProductById,
  getProductBySlug,
  getFeaturedProducts,
  getRelatedProducts,
  createProduct,
  deleteProduct,
  updateProduct
};
