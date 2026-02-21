import mongoose from 'mongoose';

const roadmapStageSchema = new mongoose.Schema({
  stageTitle: { type: String, required: true },
  educationLevel: { type: String, required: true },
  entranceExams: [{ type: String }],
  requiredSkills: [{ type: String }],
  alternatives: [{ type: String }],
  certifications: [{ type: String }],
  internshipSuggestions: [{ type: String }],
  timeline: { type: String, required: true },
  description: { type: String },
  order: { type: Number, required: true }
});

const careerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  stream: { 
    type: [String], 
    enum: ['MPC', 'BiPC', 'Commerce', 'Arts', 'Any'],
    default: ['Any']
  },
  duration: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Engineering', 'Medical', 'Commerce', 'Arts', 'Government', 'Technology', 'Science', 'Management']
  },
  requiredEducationLevel: {
    type: String,
    enum: ['10th', '12th', 'Undergraduate', 'Graduate', 'Any'],
    default: 'Any'
  },
  roadmap: [roadmapStageSchema],
  averageSalary: { type: String },
  jobOpportunities: [{ type: String }],
  topCompanies: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Career', careerSchema);