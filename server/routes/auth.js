const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'algoquest_secret_key', { expiresIn: '7d' });

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ error: 'All fields required' });

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(409).json({ error: 'Username or email already taken' });

    const user = await User.create({ username, email, password });
    const token = signToken(user._id);

    res.status(201).json({
      token,
      user: { id: user._id, username: user.username, email: user.email, xp: 0, level: 1, streak: 0, badges: [], completedChapters: [], title: user.title }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ error: 'Invalid credentials' });

    user.updateStreak();
    await user.save();
    const token = signToken(user._id);

    res.json({
      token,
      user: {
        id: user._id, username: user.username, email: user.email,
        xp: user.xp, level: user.level, streak: user.streak,
        longestStreak: user.longestStreak, badges: user.badges,
        completedChapters: user.completedChapters, title: user.title,
        totalQuestionsAnswered: user.totalQuestionsAnswered,
        totalCorrect: user.totalCorrect
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
