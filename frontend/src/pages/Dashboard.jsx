import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';

function Dashboard({ darkMode, setDarkMode }) {
  const [profile, setProfile] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await api.get('/profile');
        setProfile(profileRes.data);
        
        const roadmapsRes = await api.get('/roadmap');
        setRoadmaps(roadmapsRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex">
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="ml-64 flex-1 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Welcome to FutureFlow
          </h1>
          
          {profile ? (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                Hello, {profile.name}!
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Your career journey starts here. Explore personalized roadmaps.
              </p>
            </div>
          ) : (
            <div className="bg-yellow-100 dark:bg-yellow-900 p-6 rounded-lg mb-6">
              <p className="text-yellow-800 dark:text-yellow-200">
                Please complete your profile to get personalized recommendations.
              </p>
            </div>
          )}

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Available Career Paths
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadmaps.map(roadmap => (
              <motion.div
                key={roadmap._id}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow cursor-pointer"
                onClick={() => window.location.href = `/roadmap/${roadmap._id}`}
              >
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  {roadmap.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                  {roadmap.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded text-sm text-white ${
                    roadmap.stream === 'MPC' ? 'bg-blue-500' :
                    roadmap.stream === 'BiPC' ? 'bg-green-500' :
                    roadmap.stream === 'Commerce' ? 'bg-yellow-500' : 'bg-purple-500'
                  }`}>
                    {roadmap.stream}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    {roadmap.totalDuration}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;
