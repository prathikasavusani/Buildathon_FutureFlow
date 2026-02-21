import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  name: { type: String, required: true },
  tenthMarks: { type: Number, required: true },
  currentEducation: { type: String, required: true },
  subjectStrengths: [String],
  interests: [String],
  workType: { type: String, enum: ['private', 'government', 'entrepreneurship'], required: true },
  savedRoadmaps: [{ type: mongoose.Schema.Types.ObjectId, ref: 'CareerRoadmap' }],
  completedSteps: [{
    roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'CareerRoadmap' },
    stepId: String,
    completedAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Profile', profileSchema);
