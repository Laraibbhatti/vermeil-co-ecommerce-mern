const express = require('express');
const router = express.Router();
const { bookConsultation, addProduct, manageStock } = require('../controllers/adminController');
const { auth, adminAuth } = require('../middleware/auth');

// Book a consultation
router.post('/consultation', auth, adminAuth, bookConsultation);

// Add a product
router.post('/product', auth, adminAuth, addProduct);

// Manage stock
router.put('/stock', auth, adminAuth, manageStock);

module.exports = router;