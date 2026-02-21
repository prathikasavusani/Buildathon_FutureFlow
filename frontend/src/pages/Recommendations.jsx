import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';

function Recommendations({ darkMode, setDarkMode }) {
  const [recommendations, setRecommendations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const { data } = await api.get('/recommendations');
        setRecommendations(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRecommendations();
  }, []);

  return (
    <div className="flex">
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="ml-64 flex-1 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Recommended Career Paths
          </h1>
          
          {recommendations.length === 0 ? (
            <div className="bg-yellow-100 dark:bg-yellow-900 p-6 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">
                Complete your profile to get personalized recommendations.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map(roadmap => (
                <motion.div
                  key={roadmap._id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow cursor-pointer"
                  onClick={() => navigate(`/roadmap/${roadmap._id}`)}
                >
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                    {roadmap.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {roadmap.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded text-sm text-white ${
                      roadmap.stream === 'MPC' ? 'bg-mpc' :
                      roadmap.stream === 'BiPC' ? 'bg-bipc' :
                      roadmap.stream === 'Commerce' ? 'bg-commerce' : 'bg-arts'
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

export default Recommendations;
