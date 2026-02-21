import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';

function ProgressTracker({ darkMode, setDarkMode }) {
  const [profile, setProfile] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await api.get('/profile');
        setProfile(profileRes.data);

        if (profileRes.data?.savedRoadmaps?.length > 0) {
          const roadmapPromises = profileRes.data.savedRoadmaps.map(id =>
            api.get(`/roadmap/${id}`)
          );
          const roadmapResults = await Promise.all(roadmapPromises);
          setRoadmaps(roadmapResults.map(r => r.data));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const calculateProgress = (roadmapId, totalSteps) => {
    if (!profile?.completedSteps) return 0;
    const completed = profile.completedSteps.filter(
      step => step.roadmapId.toString() === roadmapId
    ).length;
    return Math.round((completed / totalSteps) * 100);
  };

  return (
    <div className="flex">
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="ml-64 flex-1 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Progress Tracker
          </h1>

          {!profile || roadmaps.length === 0 ? (
            <div className="bg-yellow-100 dark:bg-yellow-900 p-6 rounded-lg">
              <p className="text-yellow-800 dark:text-yellow-200">
                Save some career paths to track your progress!
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {roadmaps.map(roadmap => {
                const progress = calculateProgress(roadmap._id, roadmap.steps.length);
                const completedCount = profile.completedSteps.filter(
                  step => step.roadmapId.toString() === roadmap._id
                ).length;

                return (
                  <motion.div
                    key={roadmap._id}
                    whileHover={{ scale: 1.01 }}
                    className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow cursor-pointer"
                    onClick={() => navigate(`/roadmap/${roadmap._id}`)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                          {roadmap.title}
                        </h3>
                        <span className={`px-3 py-1 rounded text-sm text-white ${
                          roadmap.stream === 'MPC' ? 'bg-blue-500' :
                          roadmap.stream === 'BiPC' ? 'bg-green-500' :
                          roadmap.stream === 'Commerce' ? 'bg-yellow-500' : 'bg-purple-500'
                        }`}>
                          {roadmap.stream}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-blue-600">{progress}%</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {completedCount} / {roadmap.steps.length} steps
                        </div>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                        className={`h-4 rounded-full ${
                          progress === 100 ? 'bg-green-500' :
                          progress >= 50 ? 'bg-blue-500' : 'bg-yellow-500'
                        }`}
                      />
                    </div>

                    {progress === 100 && (
                      <div className="mt-4 bg-green-100 dark:bg-green-900 p-3 rounded">
                        <p className="text-green-800 dark:text-green-200 text-sm">
                          🎉 Congratulations! You've completed this roadmap!
                        </p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default ProgressTracker;
