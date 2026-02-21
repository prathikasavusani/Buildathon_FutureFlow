import express from 'express';
import CareerRoadmap from '../models/CareerRoadmap.js';
import Profile from '../models/Profile.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const query = {
      workType: profile.workType,
      'requiredMarks.min': { $lte: profile.tenthMarks }
    };

    const roadmaps = await CareerRoadmap.find(query).limit(5);
    res.json(roadmaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
