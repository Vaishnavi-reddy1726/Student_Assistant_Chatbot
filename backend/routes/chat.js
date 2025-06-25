const express = require('express');
const Chat = require('../models/Chat');
const FAQ = require('../models/FAQ');
const Feedback = require('../models/Feedback');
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

// Chatbot interaction
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;
    // Save user message
    await Chat.create({ user: req.user.userId, message, sender: 'user' });
    // Simple NLP: match FAQ
    const faqs = await FAQ.find();
    let answer = "I'm sorry, I don't know the answer to that yet.";
    for (let faq of faqs) {
      if (message.toLowerCase().includes(faq.question.toLowerCase())) {
        answer = faq.answer;
        break;
      }
    }
    // Save bot response
    await Chat.create({ user: req.user.userId, message: answer, sender: 'bot' });
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// Get chat history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user.userId }).sort({ createdAt: 1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// Submit feedback
router.post('/feedback', authMiddleware, async (req, res) => {
  try {
    const { message, rating } = req.body;
    await Feedback.create({ user: req.user.userId, message, rating });
    res.json({ message: 'Feedback submitted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router; 