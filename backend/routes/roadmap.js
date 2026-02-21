import express from 'express';
import CareerRoadmap from '../models/CareerRoadmap.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const roadmaps = await CareerRoadmap.find().populate('steps.exams');
    res.json(roadmaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.id)
      .populate('steps.exams')
      .populate('governmentRoute');
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
