import express from 'express';
import Habit from '../models/Habit.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Helper function to calculate streaks
const calculateStreaks = (completedDates) => {
  if (!completedDates || completedDates.length === 0) {
    return { currentStreak: 0, bestStreak: 0 };
  }

  const sortedDates = completedDates.sort();
  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const curr = new Date(sortedDates[i]);
    const prev = new Date(sortedDates[i - 1]);
    const dayDiff = (curr - prev) / (1000 * 60 * 60 * 24);

    if (dayDiff === 1) {
      tempStreak++;
    } else {
      bestStreak = Math.max(bestStreak, tempStreak);
      tempStreak = 1;
    }
  }

  bestStreak = Math.max(bestStreak, tempStreak);

  // Calculate current streak (if latest date is today or yesterday)
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const latestDate = sortedDates[sortedDates.length - 1];

  if (latestDate === today || latestDate === yesterday) {
    currentStreak = tempStreak;
  }

  return { currentStreak, bestStreak };
};

// Get all habits
router.get('/', auth, async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.userId });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create habit
router.post('/', auth, async (req, res) => {
  try {
    const { title, category, target, unit, frequency, icon, color } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const habit = new Habit({
      user: req.userId,
      title,
      category: category || 'Personal',
      target: target || 1,
      unit: unit || 'times',
      frequency: frequency || 'Daily',
      icon: icon || '⭐',
      color: color || '#6d5dfc',
      completedDates: []
    });

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update habit
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, category, target, unit, frequency, icon, color } = req.body;

    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    if (habit.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    if (title) habit.title = title;
    if (category) habit.category = category;
    if (target) habit.target = target;
    if (unit) habit.unit = unit;
    if (frequency) habit.frequency = frequency;
    if (icon) habit.icon = icon;
    if (color) habit.color = color;

    habit.updatedAt = new Date();
    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete habit
router.delete('/:id', auth, async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    if (habit.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Habit.deleteOne({ _id: req.params.id });
    res.json({ message: 'Habit deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle habit completion
router.post('/:id/toggle', auth, async (req, res) => {
  try {
    const { date } = req.body;
    const habitDate = date || new Date().toISOString().split('T')[0];

    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: 'Habit not found' });
    }

    if (habit.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const dateIndex = habit.completedDates.indexOf(habitDate);

    if (dateIndex > -1) {
      habit.completedDates.splice(dateIndex, 1);
    } else {
      habit.completedDates.push(habitDate);
    }

    const streaks = calculateStreaks(habit.completedDates);
    habit.currentStreak = streaks.currentStreak;
    habit.bestStreak = streaks.bestStreak;
    habit.updatedAt = new Date();

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
