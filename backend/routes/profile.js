import express from 'express';
import Profile from '../models/Profile.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    // Check if profile already exists
    const existingProfile = await Profile.findOne({ userId: req.user.userId });
    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists. Use PUT to update.' });
    }
    
    const profile = new Profile({ ...req.body, userId: req.user.userId });
    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    console.error('Profile POST error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId }).populate('savedRoadmaps');
    if (!profile) {
      return res.json(null);
    }
    res.json(profile);
  } catch (error) {
    console.error('Profile GET error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.put('/', auth, async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.userId });
    
    if (!profile) {
      // If profile doesn't exist, create it
      profile = new Profile({ ...req.body, userId: req.user.userId });
      await profile.save();
      return res.status(201).json(profile);
    }
    
    // Update existing profile
    profile = await Profile.findOneAndUpdate(
      { userId: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    );
    res.json(profile);
  } catch (error) {
    console.error('Profile PUT error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.patch('/complete-step', auth, async (req, res) => {
  try {
    const { roadmapId, stepId } = req.body;
    
    if (!roadmapId || !stepId) {
      return res.status(400).json({ message: 'roadmapId and stepId are required' });
    }

    let profile = await Profile.findOne({ userId: req.user.userId });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const alreadyCompleted = profile.completedSteps.some(
      step => step.roadmapId.toString() === roadmapId && step.stepId === stepId
    );

    if (alreadyCompleted) {
      return res.status(400).json({ message: 'Step already completed' });
    }

    profile.completedSteps.push({ roadmapId, stepId, completedAt: new Date() });
    await profile.save();
    
    res.json({ 
      success: true, 
      message: 'Step marked as complete',
      completedSteps: profile.completedSteps 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/save-roadmap/:id', auth, async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.userId });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const roadmapId = req.params.id;
    
    if (profile.savedRoadmaps.includes(roadmapId)) {
      return res.status(400).json({ message: 'Roadmap already saved' });
    }

    profile.savedRoadmaps.push(roadmapId);
    await profile.save();
    
    res.json({ 
      success: true, 
      message: 'Roadmap saved successfully',
      savedRoadmaps: profile.savedRoadmaps 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/saved-roadmaps', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId })
      .populate('savedRoadmaps');
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(profile.savedRoadmaps || []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/progress/:roadmapId', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId });
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const completedSteps = profile.completedSteps.filter(
      step => step.roadmapId.toString() === req.params.roadmapId
    );

    res.json({ completedSteps });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
