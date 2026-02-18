const express = require('express');
const router = express.Router();
const {
  bookConsultation,
  getAllConsultations,
  updateConsultationStatus,
  deleteConsultation,
} = require('../controllers/adminController');
const { auth, adminOnly } = require('../middleware/auth');

// User route: Book a consultation
router.post('/book', auth, bookConsultation);

// Admin routes: Get all consultations
router.get('/admin/all', auth, adminOnly, getAllConsultations);

// Admin route: Update consultation status
router.put('/admin/update-status', auth, adminOnly, updateConsultationStatus);

// Admin route: Delete consultation
router.delete('/admin/delete', auth, adminOnly, deleteConsultation);

module.exports = router;
