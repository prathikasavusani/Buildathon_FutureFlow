import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [stats, setStats] = useState({
    savedPaths: 0,
    questionsAsked: 0,
    repliesGiven: 0
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await api.get('/users/me');
        setUser(userRes.data);
        localStorage.setItem('userName', userRes.data.name);
        
        const roadmapsRes = await api.get('/roadmap');
        setRoadmaps(roadmapsRes.data.slice(0, 6)); // Show only 6 roadmaps
        
        // Fetch user stats
        try {
          const profileRes = await api.get('/profile');
          const savedPaths = profileRes.data?.savedRoadmaps?.length || 0;
          
          const questionsRes = await api.get('/community/questions');
          const userQuestions = questionsRes.data.filter(q => q.createdBy._id === userRes.data._id);
          const questionsAsked = userQuestions.length;
          
          // Count replies given by user
          let repliesGiven = 0;
          questionsRes.data.forEach(question => {
            question.replies.forEach(reply => {
              if (reply.repliedBy._id === userRes.data._id) {
                repliesGiven++;
              }
            });
          });
          
          setStats({ savedPaths, questionsAsked, repliesGiven });
        } catch (statsError) {
          console.log('Stats fetch error (non-critical):', statsError);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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
          Welcome to FutureFlow
        </h1>
        
        {user && (
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Hello, {user.name}! 👋
            </h2>
            <p className="text-gray-600">
              Your career journey starts here. Explore personalized roadmaps and connect with the community.
            </p>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.savedPaths}</p>
                <p className="text-gray-600">Saved Paths</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.questionsAsked}</p>
                <p className="text-gray-600">Questions Asked</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
          >
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.repliesGiven}</p>
                <p className="text-gray-600">Replies Given</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-md text-white cursor-pointer"
            onClick={() => navigate('/recommendations')}
          >
            <h3 className="text-xl font-semibold mb-2">Explore Career Paths</h3>
            <p className="text-blue-100 mb-4">Discover personalized career recommendations based on your interests</p>
            <div className="flex items-center text-blue-100">
              <span className="mr-2">Get Started</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-md text-white cursor-pointer"
            onClick={() => navigate('/community')}
          >
            <h3 className="text-xl font-semibold mb-2">Join Community</h3>
            <p className="text-green-100 mb-4">Ask questions and get guidance from peers and experts</p>
            <div className="flex items-center text-green-100">
              <span className="mr-2">Ask Question</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Popular Career Paths
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roadmaps.map(roadmap => (
            <motion.div
              key={roadmap._id}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-200 cursor-pointer hover:shadow-lg transition duration-300"
              onClick={() => navigate(`/roadmap/${roadmap._id}`)}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {roadmap.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3">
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

        {roadmaps.length > 0 && (
          <div className="text-center mt-8">
            <button
              onClick={() => navigate('/recommendations')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
            >
              View All Career Paths
            </button>
          </div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}

export default Dashboard;
