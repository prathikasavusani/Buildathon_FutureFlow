import express from 'express';
import CareerRoadmap from '../models/CareerRoadmap.js';
import Exam from '../models/Exam.js';
import GovernmentRoute from '../models/GovernmentRoute.js';
import User from '../models/User.js';
import { auth, adminAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(auth, adminAuth);

router.post('/roadmap', async (req, res) => {
  try {
    const roadmap = new CareerRoadmap(req.body);
    await roadmap.save();
    res.status(201).json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/roadmap/:id', async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/exam', async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.status(201).json(exam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/government-route', async (req, res) => {
  try {
    const route = new GovernmentRoute(req.body);
    await route.save();
    res.status(201).json(route);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
