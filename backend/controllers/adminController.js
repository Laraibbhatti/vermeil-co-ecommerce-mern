const Consultation = require('../models/Consultation');
const Product = require('../models/Product');

// Book a consultation (Users submitting)
exports.bookConsultation = async (req, res) => {
  try {
    const { name, email, phone, consultationType, date, time, message } = req.body;
    const userId = req.user.id; // From auth middleware

    const consultation = await Consultation.create({
      userId,
      name,
      email,
      phone,
      consultationType,
      date,
      time,
      message,
      status: 'pending',
    });

    res.status(201).json({ success: true, consultation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all consultations (Admin only)
exports.getAllConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find()
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, consultations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update consultation status (Admin only)
exports.updateConsultationStatus = async (req, res) => {
  try {
    const { consultationId, status, adminNotes } = req.body;

    const consultation = await Consultation.findByIdAndUpdate(
      consultationId,
      { status, adminNotes },
      { new: true }
    ).populate('userId', 'name email phone');

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    res.status(200).json({ success: true, consultation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a consultation (Admin only)
exports.deleteConsultation = async (req, res) => {
  try {
    const { consultationId } = req.body;

    const consultation = await Consultation.findByIdAndDelete(consultationId);

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    res.status(200).json({ success: true, message: 'Consultation deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add a product
exports.addProduct = async (req, res) => {
  try {
    const { name, price, stock, description, image } = req.body;
    const product = await Product.create({ name, price, stock, description, image });
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Manage stock
exports.manageStock = async (req, res) => {
  try {
    const { productId, stock } = req.body;
    const product = await Product.findByIdAndUpdate(productId, { stock }, { new: true });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};