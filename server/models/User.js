const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 20 },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  avatar: { type: String, default: '' },
  title: { type: String, default: 'Apprentice Coder' },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastActiveDate: { type: Date, default: null },
  completedChapters: [{ type: String }],
  badges: [{
    id: String,
    name: String,
    description: String,
    icon: String,
    earnedAt: { type: Date, default: Date.now }
  }],
  dailyGoalMet: { type: Boolean, default: false },
  totalQuestionsAnswered: { type: Number, default: 0 },
  totalCorrect: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.calculateLevel = function() {
  return Math.floor(this.xp / 500) + 1;
};

userSchema.methods.updateStreak = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const last = this.lastActiveDate ? new Date(this.lastActiveDate) : null;
  if (last) {
    last.setHours(0, 0, 0, 0);
    const diff = (today - last) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      this.streak += 1;
    } else if (diff > 1) {
      this.streak = 1;
    }
  } else {
    this.streak = 1;
  }
  if (this.streak > this.longestStreak) this.longestStreak = this.streak;
  this.lastActiveDate = today;
};

module.exports = mongoose.model('User', userSchema);
