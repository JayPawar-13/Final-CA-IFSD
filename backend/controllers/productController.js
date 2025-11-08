const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Compare products
// @route   POST /api/products/compare
// @access  Public
const compareProducts = asyncHandler(async (req, res) => {
  const { productIds } = req.body;
  
  if (!productIds || productIds.length < 2) {
    res.status(400);
    throw new Error('Please select at least two products to compare');
  }

  const products = await Product.find({ _id: { $in: productIds } });
  
  if (products.length !== productIds.length) {
    res.status(404);
    throw new Error('One or more products not found');
  }

  res.json(products);
});

module.exports = {
  getProducts,
  getProductById,
  compareProducts,
};