import express from 'express';
import Question from '../models/Question.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/community/questions - Get all questions
router.get('/questions', auth, async (req, res) => {
  try {
    const { category, sort } = req.query;
    
    let query = {};
    if (category && category !== 'All categories') {
      query.category = category;
    }
    
    let sortOption = { createdAt: -1 }; // Default: Newest first
    if (sort === 'Oldest First') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'Most Replies') {
      sortOption = { 'replies.length': -1 };
    }
    
    const questions = await Question.find(query)
      .populate('createdBy', 'name')
      .populate('replies.repliedBy', 'name')
      .sort(sortOption);
    
    res.json(questions);
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ message: error.message });
  }
});

// GET /api/community/questions/:id - Get single question with replies
router.get('/questions/:id', auth, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('replies.repliedBy', 'name');
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json(question);
  } catch (error) {
    console.error('Get question error:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST /api/community/questions - Create new question
router.post('/questions', auth, async (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Title, description, and category are required' });
    }
    
    const question = new Question({
      title,
      description,
      category,
      createdBy: req.user.userId
    });
    
    await question.save();
    
    const populatedQuestion = await Question.findById(question._id)
      .populate('createdBy', 'name');
    
    res.status(201).json(populatedQuestion);
  } catch (error) {
    console.error('Create question error:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST /api/community/questions/:id/reply - Reply to question
router.post('/questions/:id/reply', auth, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ message: 'Reply message is required' });
    }
    
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    const reply = {
      message,
      repliedBy: req.user.userId,
      createdAt: new Date()
    };
    
    question.replies.push(reply);
    await question.save();
    
    const updatedQuestion = await Question.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('replies.repliedBy', 'name');
    
    res.json(updatedQuestion);
  } catch (error) {
    console.error('Reply error:', error);
    res.status(500).json({ message: error.message });
  }
});

export default router;