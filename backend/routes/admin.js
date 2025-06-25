const express = require('express');
const FAQ = require('../models/FAQ');
const Feedback = require('../models/Feedback');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Auth middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided.' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token.' });
  }
};

// Admin check
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required.' });
  next();
};

// CRUD for FAQs
router.get('/faqs', authMiddleware, adminMiddleware, async (req, res) => {
  const faqs = await FAQ.find();
  res.json(faqs);
});

router.post('/faqs', authMiddleware, adminMiddleware, async (req, res) => {
  const { question, answer } = req.body;
  const faq = new FAQ({ question, answer });
  await faq.save();
  res.status(201).json(faq);
});

router.put('/faqs/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { question, answer } = req.body;
  const faq = await FAQ.findByIdAndUpdate(req.params.id, { question, answer }, { new: true });
  res.json(faq);
});

router.delete('/faqs/:id', authMiddleware, adminMiddleware, async (req, res) => {
  await FAQ.findByIdAndDelete(req.params.id);
  res.json({ message: 'FAQ deleted.' });
});

// View feedback
router.get('/feedback', authMiddleware, adminMiddleware, async (req, res) => {
  const feedbacks = await Feedback.find().populate('user', 'name email');
  res.json(feedbacks);
});

// View users
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

module.exports = router; 