const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const User = require('../models/User');

const BADGES = [
  { id: 'first_blood', name: 'First Blood', description: 'Complete your first chapter', icon: '⚔️', condition: (u) => u.completedChapters.length >= 1 },
  { id: 'array_master', name: 'Array Master', description: 'Complete the Arrays chapter', icon: '📦', condition: (u) => u.completedChapters.includes('arrays') },
  { id: 'tree_whisperer', name: 'Tree Whisperer', description: 'Complete Trees & Traversal', icon: '🌳', condition: (u) => u.completedChapters.includes('trees') },
  { id: 'dp_sage', name: 'DP Sage', description: 'Complete Dynamic Programming', icon: '🧠', condition: (u) => u.completedChapters.includes('dp') },
  { id: 'streak_3', name: 'On Fire', description: '3-day streak', icon: '🔥', condition: (u) => u.streak >= 3 },
  { id: 'streak_7', name: 'Unstoppable', description: '7-day streak', icon: '⚡', condition: (u) => u.streak >= 7 },
  { id: 'xp_500', name: 'Rising Star', description: 'Earn 500 XP', icon: '⭐', condition: (u) => u.xp >= 500 },
  { id: 'xp_2000', name: 'Legend', description: 'Earn 2000 XP', icon: '👑', condition: (u) => u.xp >= 2000 },
  { id: 'perfect_10', name: 'Perfectionist', description: 'Answer 10 questions correctly in a row', icon: '💎', condition: (u) => u.totalCorrect >= 10 },
  { id: 'completionist', name: 'Completionist', description: 'Finish all chapters', icon: '🏆', condition: (u) => u.completedChapters.length >= 10 },
];

const TITLES = [
  { xp: 0, title: 'Apprentice Coder' },
  { xp: 200, title: 'Algorithm Novice' },
  { xp: 500, title: 'Data Wrangler' },
  { xp: 1000, title: 'Structure Seeker' },
  { xp: 2000, title: 'Complexity Tamer' },
  { xp: 3500, title: 'Graph Guru' },
  { xp: 5000, title: 'DSA Master' },
];

function getTitle(xp) {
  let t = TITLES[0].title;
  for (const tier of TITLES) { if (xp >= tier.xp) t = tier.title; }
  return t;
}

// Submit chapter completion
router.post('/complete', protect, async (req, res) => {
  try {
    const { chapterId, xpEarned, questionsAnswered, correctAnswers } = req.body;
    const user = req.user;

    const alreadyDone = user.completedChapters.includes(chapterId);
    if (!alreadyDone) {
      user.completedChapters.push(chapterId);
      user.xp += xpEarned || 0;
    }

    user.totalQuestionsAnswered += questionsAnswered || 0;
    user.totalCorrect += correctAnswers || 0;
    user.level = user.calculateLevel();
    user.title = getTitle(user.xp);
    user.updateStreak();

    // Check badges
    const newBadges = [];
    for (const badge of BADGES) {
      const alreadyHas = user.badges.find(b => b.id === badge.id);
      if (!alreadyHas && badge.condition(user)) {
        user.badges.push({ id: badge.id, name: badge.name, description: badge.description, icon: badge.icon });
        newBadges.push({ id: badge.id, name: badge.name, description: badge.description, icon: badge.icon });
      }
    }

    await user.save();

    res.json({
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      longestStreak: user.longestStreak,
      completedChapters: user.completedChapters,
      badges: user.badges,
      newBadges,
      title: user.title
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get my profile
router.get('/me', protect, async (req, res) => {
  const u = req.user;
  res.json({
    id: u._id, username: u.username, email: u.email,
    xp: u.xp, level: u.level, streak: u.streak,
    longestStreak: u.longestStreak, badges: u.badges,
    completedChapters: u.completedChapters, title: u.title,
    totalQuestionsAnswered: u.totalQuestionsAnswered,
    totalCorrect: u.totalCorrect, createdAt: u.createdAt
  });
});

module.exports = router;
