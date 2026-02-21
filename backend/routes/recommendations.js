import express from 'express';
import Career from '../models/Career.js';
import User from '../models/User.js';
import { auth } from '../middleware/auth.js';
import { getCareerRecommendations } from '../utils/eligibilityEngine.js';

const router = express.Router();

// GET /api/recommendations - Get personalized career recommendations with eligibility scoring
router.get('/', auth, async (req, res) => {
  try {
    // 1️⃣ Fetch logged-in user with full profile
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // 2️⃣ Fetch all careers
    const careers = await Career.find({});
    
    if (careers.length === 0) {
      return res.json({
        success: true,
        recommendations: [],
        message: 'No careers available at the moment'
      });
    }

    // 3️⃣ Run eligibility scoring algorithm
    const recommendations = getCareerRecommendations(user, careers, 50);

    // 4️⃣ Return sorted careers by match score
    res.json({
      success: true,
      recommendations,
      totalCareers: careers.length,
      matchedCareers: recommendations.length,
      userProfile: {
        educationLevel: user.currentEducationLevel,
        stream: user.stream,
        skillsCount: user.skills?.length || 0,
        interestsCount: user.interests?.length || 0,
        hasCareerGoals: !!user.careerGoals
      }
    });
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

export default router;
