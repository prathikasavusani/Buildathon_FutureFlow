import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const { data } = await api.get('/recommendations');
        setRecommendations(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Recommended Career Paths
        </h1>
        
        {recommendations.length === 0 ? (
          <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
            <p className="text-yellow-800">
              Complete your profile to get personalized recommendations.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map(roadmap => (
              <motion.div
                key={roadmap._id}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition duration-300"
                onClick={() => navigate(`/roadmap/${roadmap._id}`)}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {roadmap.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {roadmap.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-lg text-sm text-white ${
                    roadmap.stream === 'MPC' ? 'bg-blue-500' :
                    roadmap.stream === 'BiPC' ? 'bg-green-500' :
                    roadmap.stream === 'Commerce' ? 'bg-yellow-500' : 'bg-purple-500'
                  }`}>
                    {roadmap.stream}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {roadmap.totalDuration}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}

export default Recommendations;
