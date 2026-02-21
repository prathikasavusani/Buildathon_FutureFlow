import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';

function Signup({ setAuth, setRole }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    tenthMarks: '',
    currentEducation: '',
    subjectStrengths: [],
    interests: [],
    workType: 'private'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();
    
    if (step === 1) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      setError('');
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Create user account
      const { data } = await api.post('/auth/signup', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.userId);
      localStorage.setItem('role', data.role);
      localStorage.setItem('userName', data.name);
      
      // Create profile automatically
      await api.post('/profile', {
        name: formData.name,
        tenthMarks: formData.tenthMarks,
        currentEducation: formData.currentEducation,
        subjectStrengths: formData.subjectStrengths,
        interests: formData.interests,
        workType: formData.workType
      });
      
      setAuth(true);
      setRole(data.role);
      
      navigate('/recommendations');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  const handleSubjectToggle = (subject) => {
    if (formData.subjectStrengths.includes(subject)) {
      setFormData({
        ...formData,
        subjectStrengths: formData.subjectStrengths.filter(s => s !== subject)
      });
    } else {
      setFormData({
        ...formData,
        subjectStrengths: [...formData.subjectStrengths, subject]
      });
    }
  };

  const handleInterestToggle = (interest) => {
    if (formData.interests.includes(interest)) {
      setFormData({
        ...formData,
        interests: formData.interests.filter(i => i !== interest)
      });
    } else {
      setFormData({
        ...formData,
        interests: [...formData.interests, interest]
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600 py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md mx-4"
      >
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Create Account</h2>
        <p className="text-center text-gray-600 mb-6">Step {step} of 2</p>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
        
        {step === 1 ? (
          <form onSubmit={handleNext} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
            <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
              Next
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">10th Marks (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="e.g., 85"
                value={formData.tenthMarks}
                onChange={(e) => setFormData({...formData, tenthMarks: e.target.value})}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Education Level</label>
              <select
                value={formData.currentEducation}
                onChange={(e) => setFormData({...formData, currentEducation: e.target.value})}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="">Select</option>
                <option value="10th">10th Standard</option>
                <option value="12th">12th Standard</option>
                <option value="undergraduate">Undergraduate</option>
                <option value="graduate">Graduate</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject Strengths (Select all that apply)</label>
              <div className="grid grid-cols-2 gap-2">
                {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Commerce', 'Arts'].map(subject => (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => handleSubjectToggle(subject)}
                    className={`px-3 py-2 rounded text-sm transition ${
                      formData.subjectStrengths.includes(subject)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interests (Select all that apply)</label>
              <div className="grid grid-cols-2 gap-2">
                {['Technology', 'Healthcare', 'Business', 'Teaching', 'Research', 'Creative'].map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    className={`px-3 py-2 rounded text-sm transition ${
                      formData.interests.includes(interest)
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Work Type Preference</label>
              <select
                value={formData.workType}
                onChange={(e) => setFormData({...formData, workType: e.target.value})}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="private">Private Sector</option>
                <option value="government">Government</option>
                <option value="entrepreneurship">Entrepreneurship</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400 transition"
              >
                Back
              </button>
              <button type="submit" className="w-2/3 bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
                Create Account
              </button>
            </div>
          </form>
        )}
        
        <p className="text-center mt-4 text-gray-600">
          Already have an account? <Link to="/login" className="text-purple-600 hover:underline">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Signup;
