import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Health', 'Fitness', 'Mindfulness', 'Learning', 'Productivity', 'Personal'],
    default: 'Personal'
  },
  target: {
    type: Number,
    default: 1
  },
  unit: {
    type: String,
    default: 'times'
  },
  frequency: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly'],
    default: 'Daily'
  },
  icon: {
    type: String,
    default: '⭐'
  },
  color: {
    type: String,
    default: '#6d5dfc'
  },
  completedDates: [
    {
      type: String,
      format: 'YYYY-MM-DD'
    }
  ],
  currentStreak: {
    type: Number,
    default: 0
  },
  bestStreak: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Habit', habitSchema);
