const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  compareProducts,
} = require('../controllers/productController');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/compare', compareProducts);

module.exports = router;