import mongoose from 'mongoose';

const examSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  description: String,
  eligibility: String,
  pattern: String,
  preparationTips: [String],
  importantTopics: [String],
  resources: [String],
  frequency: String
});

export default mongoose.model('Exam', examSchema);
