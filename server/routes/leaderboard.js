const express = require('express');
const router = express.Router();
const User = require('../models/User');
const protect = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const type = req.query.type || 'xp';
    const sortField = type === 'streak' ? 'streak' : type === 'chapters' ? 'completedChapters' : 'xp';

    let users;
    if (sortField === 'completedChapters') {
      users = await User.aggregate([
        { $addFields: { chapterCount: { $size: '$completedChapters' } } },
        { $sort: { chapterCount: -1 } },
        { $limit: 50 },
        { $project: { username: 1, xp: 1, level: 1, streak: 1, title: 1, chapterCount: 1, badges: 1 } }
      ]);
    } else {
      users = await User.find({}, 'username xp level streak longestStreak title badges completedChapters')
        .sort({ [sortField]: -1 }).limit(50).lean();
      users = users.map(u => ({ ...u, chapterCount: u.completedChapters?.length || 0 }));
    }

    const myRank = users.findIndex(u => u._id?.toString() === req.user._id.toString()) + 1;

    res.json({ users, myRank, total: await User.countDocuments() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
