import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import MatchCard from '../components/MatchCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from '../components/Toast';
import api from '../utils/api';

function MyCareerPath() {
  const [recommendations, setRecommendations] = useState([]);
  const [savedCareers, setSavedCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Get user data
      const userRes = await api.get('/users/me');
      setUser(userRes.data);
      
      // Get personalized recommendations with eligibility scoring
      const recommendationsRes = await api.get('/recommendations');
      
      if (recommendationsRes.data.success) {
        setRecommendations(recommendationsRes.data.recommendations);
        setUserProfile(recommendationsRes.data.userProfile);
      }
      
      // Get saved career paths
      try {
        const savedCareersRes = await api.get('/users/saved-careers');
        setSavedCareers(savedCareersRes.data);
      } catch (savedError) {
        console.log('Saved careers fetch error (non-critical):', savedError);
      }
    } catch (error) {
      console.error('Fetch data error:', error);
      toast.error('Failed to load career recommendations');
    } finally {
      setLoading(false);
    }
  };

  const getProfileCompleteness = () => {
    if (!user) return 0;
    
    const fields = [
      user.name,
      user.email,
      user.currentEducationLevel,
      user.stream,
      user.skills?.length > 0,
      user.interests?.length > 0,
      user.careerGoals
    ];
    
    const completedFields = fields.filter(field => field).length;
    return Math.round((completedFields / fields.length) * 100);
  };

  const profileCompleteness = getProfileCompleteness();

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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Career Path</h1>
          <p className="text-gray-600">
            AI-powered career recommendations based on your profile and eligibility
          </p>
        </div>

        {/* Profile Completeness Alert */}
        {profileCompleteness < 100 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6"
          >
            <div className="flex">
              <svg className="w-6 h-6 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-yellow-800">
                  Complete your profile for better recommendations
                </h3>
                <p className="text-sm text-yellow-700 mt-1">
                  Your profile is {profileCompleteness}% complete. Add more details to get more accurate career matches.
                </p>
                <button
                  onClick={() => navigate('/profile')}
                  className="mt-2 text-sm font-medium text-yellow-800 hover:text-yellow-900 underline"
                >
                  Complete Profile →
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Profile Summary Stats */}
        {userProfile && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Profile Summary</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">{userProfile.educationLevel || 'Not set'}</div>
                <div className="text-xs text-gray-600 mt-1">Education Level</div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">{userProfile.stream || 'Not set'}</div>
                <div className="text-xs text-gray-600 mt-1">Stream</div>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">{userProfile.skillsCount}</div>
                <div className="text-xs text-gray-600 mt-1">Skills</div>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-600">{userProfile.interestsCount}</div>
                <div className="text-xs text-gray-600 mt-1">Interests</div>
              </div>
              
              <div className="bg-pink-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-pink-600">
                  {userProfile.hasCareerGoals ? '✓' : '✗'}
                </div>
                <div className="text-xs text-gray-600 mt-1">Career Goals</div>
              </div>
            </div>
          </div>
        )}

        {/* Personalized Recommendations */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Personalized Career Recommendations</h2>
              <p className="text-gray-600 mt-1">
                Based on eligibility scoring and AI-powered matching
              </p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="px-4 py-2 text-blue-600 hover:text-blue-800 transition duration-200 flex items-center space-x-1"
            >
              <span>Explore All</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No recommendations yet</h3>
              <p className="text-gray-600 mb-6">
                Complete your profile to get personalized career recommendations with eligibility scores
              </p>
              <div className="flex space-x-4 justify-center">
                <button
                  onClick={() => navigate('/profile')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                >
                  Complete Profile
                </button>
                <button
                  onClick={() => navigate('/explore')}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition duration-300"
                >
                  Explore All Careers
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Match Statistics */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 mb-6 text-white">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold">{recommendations.length}</div>
                    <div className="text-blue-100 text-sm">Matched Careers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">
                      {recommendations.filter(r => r.eligibilityLevel === 'High').length}
                    </div>
                    <div className="text-blue-100 text-sm">High Eligibility</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">
                      {recommendations[0]?.matchScore || 0}%
                    </div>
                    <div className="text-blue-100 text-sm">Top Match Score</div>
                  </div>
                </div>
              </div>

              {/* Recommendation Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {recommendations.map((recommendation, index) => (
                  <MatchCard
                    key={recommendation.careerId}
                    recommendation={recommendation}
                    index={index}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-md text-white cursor-pointer"
            onClick={() => navigate('/explore')}
          >
            <h3 className="text-xl font-semibold mb-2">Explore More Careers</h3>
            <p className="text-blue-100 mb-4">
              Browse all available career paths and find your perfect match
            </p>
            <div className="flex items-center text-blue-100">
              <span className="mr-2">Browse Careers</span>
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
            <h3 className="text-xl font-semibold mb-2">Get Career Guidance</h3>
            <p className="text-green-100 mb-4">
              Ask questions and get advice from peers and career experts
            </p>
            <div className="flex items-center text-green-100">
              <span className="mr-2">Join Community</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

export default MyCareerPath;