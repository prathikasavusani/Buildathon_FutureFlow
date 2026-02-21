import mongoose from 'mongoose';

const replySchema = new mongoose.Schema({
  message: { type: String, required: true },
  repliedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

const questionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['General', 'Engineering', 'Medical', 'Commerce', 'Arts', 'Government Jobs', 'Entrance Exams', 'Career Guidance']
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  replies: [replySchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Question', questionSchema);