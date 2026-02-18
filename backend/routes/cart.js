const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  removeFromCart,
  updateCart,
  clearCart,
} = require('../controllers/cartController');
const { auth } = require('../middleware/auth');

router.get('/', auth, getCart);
router.post('/add', auth, addToCart);
router.delete('/remove', auth, removeFromCart);
router.put('/update', auth, updateCart);
router.delete('/clear', auth, clearCart);

module.exports = router;
