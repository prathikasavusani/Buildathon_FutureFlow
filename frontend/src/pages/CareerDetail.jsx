import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import RoadmapTimeline from '../components/RoadmapTimeline';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from '../components/Toast';
import api from '../utils/api';

function CareerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  
  // Get personalized roadmap from navigation state (if coming from recommendations)
  const personalizedRoadmap = location.state?.personalizedRoadmap;

  useEffect(() => {
    fetchCareer();
    checkIfSaved();
  }, [id]);

  const fetchCareer = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/careers/${id}`);
      setCareer(data);
    } catch (error) {
      console.error('Fetch career error:', error);
      toast.error('Failed to load career details');
      navigate('/explore');
    } finally {
      setLoading(false);
    }
  };

  const checkIfSaved = async () => {
    try {
      const { data } = await api.get('/users/me');
      setIsSaved(data?.savedCareers?.some(career => career._id === id || career === id) || false);
    } catch (error) {
      console.log('Check saved status error (non-critical):', error);
    }
  };

  const handleSaveCareer = async () => {
    try {
      setSaving(true);
      await api.post(`/users/save-career/${id}`);
      setIsSaved(true);
      toast.success('Career path saved successfully! 💾');
    } catch (error) {
      console.error('Save career error:', error);
      toast.error('Failed to save career path');
    } finally {
      setSaving(false);
    }
  };

  const getStreamColor = (streams) => {
    if (!streams || streams.length === 0) return 'bg-gray-500';
    const stream = streams[0];
    switch (stream) {
      case 'MPC': return 'bg-blue-500';
      case 'BiPC': return 'bg-green-500';
      case 'Commerce': return 'bg-yellow-500';
      case 'Arts': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  if (!career) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Career not found</h2>
          <button
            onClick={() => navigate('/explore')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Back to Explore
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Back Button */}
        <button
          onClick={() => navigate('/explore')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Explore</span>
        </button>

        {/* Career Header */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V8m8 0V6a2 2 0 00-2-2H10a2 2 0 00-2 2v2m0 0h8" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{career.title}</h1>
                  <p className="text-lg text-gray-600">{career.category}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                {career.description}
              </p>

              {/* Career Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">{career.duration}</p>
                </div>
                
                {career.averageSalary && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Average Salary</p>
                    <p className="font-semibold text-green-700">{career.averageSalary}</p>
                  </div>
                )}
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Required Stream</p>
                  <div className="flex flex-wrap gap-1">
                    {career.stream.map((stream, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 rounded text-xs text-white ${getStreamColor([stream])}`}
                      >
                        {stream}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Education Level</p>
                  <p className="font-semibold text-purple-700">{career.requiredEducationLevel}</p>
                </div>
              </div>

              {/* Job Opportunities */}
              {career.jobOpportunities && career.jobOpportunities.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Job Opportunities</h3>
                  <div className="flex flex-wrap gap-2">
                    {career.jobOpportunities.map((job, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-blue-100 text-blue-800 rounded-lg text-sm"
                      >
                        {job}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Top Companies */}
              {career.topCompanies && career.topCompanies.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Top Companies</h3>
                  <div className="flex flex-wrap gap-2">
                    {career.topCompanies.map((company, index) => (
                      <span
                        key={index}
                        className="px-3 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Save Button */}
            <div className="lg:ml-8 mt-6 lg:mt-0">
              <button
                onClick={handleSaveCareer}
                disabled={isSaved || saving}
                className={`px-6 py-3 rounded-lg transition duration-300 flex items-center space-x-2 ${
                  isSaved
                    ? 'bg-green-500 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {saving ? (
                  <>
                    <LoadingSpinner size="sm" />
                    <span>Saving...</span>
                  </>
                ) : isSaved ? (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                    <span>Save Career Path</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Career Roadmap */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {personalizedRoadmap ? 'Your Personalized Career Roadmap' : 'Career Roadmap'}
            </h2>
            <p className="text-gray-600">
              {personalizedRoadmap 
                ? 'Customized roadmap based on your profile with eligibility status and skill gaps'
                : 'Follow this step-by-step guide from 10th class to career growth'
              }
            </p>
            {personalizedRoadmap && (
              <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-4">
                <div className="flex">
                  <svg className="w-5 h-5 text-blue-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-blue-700">
                    This roadmap is personalized for you based on your current education level, skills, and career goals.
                  </p>
                </div>
              </div>
            )}
          </div>

          <RoadmapTimeline roadmap={personalizedRoadmap || career.roadmap} />
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

export default CareerDetail;