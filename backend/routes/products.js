const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  deleteReview,
} = require('../controllers/productController');
const { auth, adminOnly } = require('../middleware/auth');

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', auth, adminOnly, createProduct);
router.put('/:id', auth, adminOnly, updateProduct);
router.delete('/:id', auth, adminOnly, deleteProduct);
// any visitor can post a review (authentication optional)
router.post('/:id/review', addReview);

// admin only route to remove a specific review
router.delete('/:id/review/:reviewId', auth, adminOnly, deleteReview);

module.exports = router;
