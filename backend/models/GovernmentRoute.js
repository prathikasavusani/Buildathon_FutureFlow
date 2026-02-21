import mongoose from 'mongoose';

const governmentRouteSchema = new mongoose.Schema({
  careerTitle: String,
  requiredDegree: String,
  exams: [{
    name: String,
    stages: [String],
    ageLimit: String,
    attempts: String
  }],
  preparationPlan: [{
    phase: String,
    duration: String,
    focus: [String]
  }],
  strategy: [String]
});

export default mongoose.model('GovernmentRoute', governmentRouteSchema);
