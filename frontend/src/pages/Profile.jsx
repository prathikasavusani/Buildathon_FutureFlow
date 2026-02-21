import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';

function Profile({ darkMode, setDarkMode }) {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    tenthMarks: '',
    currentEducation: '',
    subjectStrengths: [],
    interests: [],
    workType: 'private'
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/profile');
        if (data) {
          setProfile(data);
          setFormData(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (profile) {
        await api.put('/profile', formData);
        alert('Profile updated successfully!');
      } else {
        await api.post('/profile', formData);
        alert('Profile created successfully!');
      }
      window.location.reload();
    } catch (err) {
      console.error('Profile save error:', err);
      alert(err.response?.data?.message || 'Failed to save profile');
    }
  };

  return (
    <div className="flex">
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="ml-64 flex-1 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Your Profile
          </h1>
          
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow max-w-2xl">
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border rounded dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">10th Marks (%)</label>
                <input
                  type="number"
                  value={formData.tenthMarks}
                  onChange={(e) => setFormData({...formData, tenthMarks: e.target.value})}
                  className="w-full px-4 py-2 border rounded dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2">Current Education Level</label>
                <select
                  value={formData.currentEducation}
                  onChange={(e) => setFormData({...formData, currentEducation: e.target.value})}
                  className="w-full px-4 py-2 border rounded dark:bg-gray-700 dark:text-white"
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
                <label className="block text-gray-700 dark:text-gray-300 mb-2">Work Type Preference</label>
                <select
                  value={formData.workType}
                  onChange={(e) => setFormData({...formData, workType: e.target.value})}
                  className="w-full px-4 py-2 border rounded dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="private">Private Sector</option>
                  <option value="government">Government</option>
                  <option value="entrepreneurship">Entrepreneurship</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                Save Profile
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default Profile;
