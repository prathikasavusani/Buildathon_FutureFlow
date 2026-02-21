import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';

function RoadmapDetail({ darkMode, setDarkMode }) {
  const { id } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const roadmapRes = await api.get(`/roadmap/${id}`);
        setRoadmap(roadmapRes.data);

        const progressRes = await api.get(`/profile/progress/${id}`);
        setCompletedSteps(progressRes.data.completedSteps.map(s => s.stepId));

        const profileRes = await api.get('/profile');
        setIsSaved(profileRes.data?.savedRoadmaps?.includes(id) || false);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleCompleteStep = async (stepId) => {
    try {
      await api.patch('/profile/complete-step', { 
        roadmapId: id, 
        stepId: stepId 
      });
      
      setCompletedSteps([...completedSteps, stepId]);
      alert('Step marked as complete!');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to mark step as complete';
      alert(errorMsg);
    }
  };

  const handleSaveRoadmap = async () => {
    try {
      await api.post(`/profile/save-roadmap/${id}`);
      setIsSaved(true);
      alert('Path saved successfully!');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to save path';
      alert(errorMsg);
    }
  };

  const calculateProgress = () => {
    if (!roadmap || !roadmap.steps) return 0;
    const total = roadmap.steps.length;
    const completed = completedSteps.length;
    return Math.round((completed / total) * 100);
  };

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

  if (!roadmap) {
    return (
      <div className="flex">
        <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="ml-64 flex-1 p-8">
          <div className="bg-red-100 dark:bg-red-900 p-6 rounded-lg">
            <p className="text-red-800 dark:text-red-200">Roadmap not found</p>
          </div>
        </div>
      </div>
    );
  }

  const progress = calculateProgress();

  return (
    <div className="flex">
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="ml-64 flex-1 p-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              {roadmap.title}
            </h1>
            <button
              onClick={handleSaveRoadmap}
              disabled={isSaved}
              className={`px-6 py-2 rounded-lg transition ${
                isSaved
                  ? 'bg-green-500 text-white cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSaved ? '✓ Saved' : 'Save Path'}
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6">
            <p className="text-gray-600 dark:text-gray-300 mb-4">{roadmap.description}</p>
            <div className="flex gap-4 mb-4">
              <span className={`px-3 py-1 rounded text-white ${
                roadmap.stream === 'MPC' ? 'bg-blue-500' :
                roadmap.stream === 'BiPC' ? 'bg-green-500' :
                roadmap.stream === 'Commerce' ? 'bg-yellow-500' : 'bg-purple-500'
              }`}>
                {roadmap.stream}
              </span>
              <span className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded text-gray-700 dark:text-gray-300">
                {roadmap.totalDuration}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Progress: {progress}%
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {completedSteps.length} / {roadmap.steps.length} steps completed
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-blue-600 h-3 rounded-full"
                />
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Step-by-Step Roadmap
          </h2>

          <div className="space-y-6">
            {roadmap.steps.map((step, index) => {
              const isCompleted = completedSteps.includes(step._id);
              
              return (
                <motion.div
                  key={step._id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow ${
                    isCompleted ? 'border-2 border-green-500' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                      isCompleted ? 'bg-green-500 text-white' : 'bg-blue-600 text-white'
                    }`}>
                      {isCompleted ? '✓' : step.stepNumber}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-3">{step.description}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        Duration: {step.duration}
                      </p>
                      
                      {step.details.length > 0 && (
                        <div className="mb-3">
                          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Details:</h4>
                          <ul className="list-disc list-inside space-y-1">
                            {step.details.map((detail, i) => (
                              <li key={i} className="text-gray-600 dark:text-gray-400">{detail}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.skills.length > 0 && (
                        <div className="mb-3">
                          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Skills to Learn:</h4>
                          <div className="flex flex-wrap gap-2">
                            {step.skills.map((skill, i) => (
                              <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded text-sm">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {step.alternatives.length > 0 && (
                        <div className="mb-3">
                          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Alternatives:</h4>
                          <ul className="list-disc list-inside space-y-1">
                            {step.alternatives.map((alt, i) => (
                              <li key={i} className="text-gray-600 dark:text-gray-400">{alt}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <button
                        onClick={() => handleCompleteStep(step._id)}
                        disabled={isCompleted}
                        className={`mt-3 px-6 py-2 rounded-lg transition ${
                          isCompleted
                            ? 'bg-green-500 text-white cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {isCompleted ? '✓ Completed' : 'Mark as Done'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {roadmap.backupOptions.length > 0 && (
            <div className="mt-8 bg-yellow-50 dark:bg-yellow-900 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                Backup Career Options
              </h3>
              <ul className="list-disc list-inside space-y-2">
                {roadmap.backupOptions.map((option, i) => (
                  <li key={i} className="text-gray-700 dark:text-gray-300">{option}</li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default RoadmapDetail;
