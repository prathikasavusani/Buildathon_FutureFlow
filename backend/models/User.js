import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  
  // Extended profile fields
  phone: { type: String },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  dateOfBirth: { type: Date },
  currentEducationLevel: { 
    type: String, 
    enum: ['10th', '12th', 'Undergraduate', 'Graduate', 'Postgraduate'] 
  },
  stream: { 
    type: String, 
    enum: ['MPC', 'BiPC', 'Commerce', 'Arts', 'Other'] 
  },
  skills: [{ type: String }],
  interests: [{ type: String }],
  location: { type: String },
  careerGoals: { type: String },
  bio: { type: String },
  marksPercentage: { type: Number, min: 0, max: 100 },
  
  // Career-related fields
  savedCareers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Career' }],
  
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
