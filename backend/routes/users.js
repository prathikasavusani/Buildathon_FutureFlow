import express from 'express';
import User from '../models/User.js';
import Career from '../models/Career.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/users/me - Get current user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password').populate('savedCareers');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/users/update - Update user profile
router.put('/update', auth, async (req, res) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      gender, 
      dateOfBirth, 
      currentEducationLevel, 
      stream, 
      skills, 
      interests, 
      location, 
      careerGoals, 
      bio 
    } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // Check if email is already taken by another user
    const existingUser = await User.findOne({ 
      email, 
      _id: { $ne: req.user.userId } 
    });
    
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    const updateData = {
      name,
      email,
      phone,
      gender,
      dateOfBirth,
      currentEducationLevel,
      stream,
      skills: Array.isArray(skills) ? skills : [],
      interests: Array.isArray(interests) ? interests : [],
      location,
      careerGoals,
      bio
    };

    const updatedUser = await User.findByIdAndUpdate(
      req.user.userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updatedUser);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST /api/users/save-career/:id - Save a career path
router.post('/save-career/:id', auth, async (req, res) => {
  try {
    const careerId = req.params.id;
    
    // Check if career exists
    const career = await Career.findById(careerId);
    if (!career) {
      return res.status(404).json({ message: 'Career not found' });
    }
    
    // Get user
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if already saved
    if (user.savedCareers.includes(careerId)) {
      return res.status(400).json({ message: 'Career already saved' });
    }
    
    // Add to saved careers
    user.savedCareers.push(careerId);
    await user.save();
    
    res.json({ 
      success: true, 
      message: 'Career saved successfully',
      savedCareers: user.savedCareers 
    });
  } catch (error) {
    console.error('Save career error:', error);
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/users/unsave-career/:id - Remove a saved career
router.delete('/unsave-career/:id', auth, async (req, res) => {
  try {
    const careerId = req.params.id;
    
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Remove from saved careers
    user.savedCareers = user.savedCareers.filter(id => id.toString() !== careerId);
    await user.save();
    
    res.json({ 
      success: true, 
      message: 'Career removed from saved list',
      savedCareers: user.savedCareers 
    });
  } catch (error) {
    console.error('Unsave career error:', error);
    res.status(500).json({ message: error.message });
  }
});

// GET /api/users/saved-careers - Get user's saved careers
router.get('/saved-careers', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('savedCareers');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user.savedCareers || []);
  } catch (error) {
    console.error('Get saved careers error:', error);
    res.status(500).json({ message: error.message });
  }
});

export default router;