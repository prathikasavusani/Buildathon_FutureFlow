import express from 'express';
import Career from '../models/Career.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/careers - Get all careers
router.get('/', auth, async (req, res) => {
  try {
    const { category, stream } = req.query;
    
    let query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (stream && stream !== 'All') {
      query.stream = { $in: [stream, 'Any'] };
    }
    
    const careers = await Career.find(query).sort({ createdAt: -1 });
    res.json(careers);
  } catch (error) {
    console.error('Get careers error:', error);
    res.status(500).json({ message: error.message });
  }
});

// GET /api/careers/:id - Get single career with full roadmap
router.get('/:id', auth, async (req, res) => {
  try {
    const career = await Career.findById(req.params.id);
    
    if (!career) {
      return res.status(404).json({ message: 'Career not found' });
    }
    
    res.json(career);
  } catch (error) {
    console.error('Get career error:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST /api/careers - Create new career (admin only)
router.post('/', auth, async (req, res) => {
  try {
    // Check if user is admin
    const userId = req.user.userId;
    const User = (await import('../models/User.js')).default;
    const user = await User.findById(userId);
    
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    
    const career = new Career(req.body);
    await career.save();
    
    res.status(201).json(career);
  } catch (error) {
    console.error('Create career error:', error);
    res.status(500).json({ message: error.message });
  }
});

export default router;