import express from 'express';
import Routine from '../models/Routine.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all routines
router.get('/', auth, async (req, res) => {
  try {
    const routines = await Routine.find({ user: req.userId });
    res.json(routines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create routine
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, steps } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const routine = new Routine({
      user: req.userId,
      name,
      description: description || '',
      steps: steps || []
    });

    await routine.save();
    res.json(routine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update routine
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, description, steps } = req.body;

    const routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ error: 'Routine not found' });
    }

    if (routine.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    if (name) routine.name = name;
    if (description) routine.description = description;
    if (steps) routine.steps = steps;

    routine.updatedAt = new Date();
    await routine.save();
    res.json(routine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete routine
router.delete('/:id', auth, async (req, res) => {
  try {
    const routine = await Routine.findById(req.params.id);
    if (!routine) {
      return res.status(404).json({ error: 'Routine not found' });
    }

    if (routine.user.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Routine.deleteOne({ _id: req.params.id });
    res.json({ message: 'Routine deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
