import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';

function SavedPaths({ darkMode, setDarkMode }) {
  const [savedRoadmaps, setSavedRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSavedRoadmaps = async () => {
      try {
        const { data } = await api.get('/profile/saved-roadmaps');
        setSavedRoadmaps(data);
      } catch (err) {
        console.error('Failed to load saved paths');
      } finally {
        setLoading(false);
      }
    };
    fetchSavedRoadmaps();
  }, []);

  if (loading) {
    return (
      <div className="flex">
        <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="ml-64 flex-1 p-8 flex items-center justify-center">
          <div className="text-gray-600 dark:text-gray-400">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="ml-64 flex-1 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Saved Career Paths
          </h1>
          
          {savedRoadmaps.length === 0 ? (
            <div className="bg-yellow-100 dark:bg-yellow-900 p-6 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">
                You haven't saved any career paths yet. Explore roadmaps and save the ones you're interested in!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedRoadmaps.map(roadmap => (
                <motion.div
                  key={roadmap._id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow cursor-pointer"
                  onClick={() => navigate(`/roadmap/${roadmap._id}`)}
                >
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                    {roadmap.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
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
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default SavedPaths;
