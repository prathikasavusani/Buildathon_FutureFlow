import mongoose from 'mongoose';

const careerRoadmapSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  stream: { type: String, required: true },
  description: String,
  workType: [String],
  requiredMarks: { min: Number, max: Number },
  steps: [{
    stepNumber: Number,
    title: String,
    description: String,
    duration: String,
    details: [String],
    exams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Exam' }],
    skills: [String],
    alternatives: [String]
  }],
  backupOptions: [String],
  governmentRoute: { type: mongoose.Schema.Types.ObjectId, ref: 'GovernmentRoute' },
  totalDuration: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('CareerRoadmap', careerRoadmapSchema);
