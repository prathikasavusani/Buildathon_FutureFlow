import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import EligibilityBadge from './EligibilityBadge';

function MatchCard({ recommendation, index }) {
  const navigate = useNavigate();
  const [displayScore, setDisplayScore] = useState(0);

  // Animated counter for match score
  useEffect(() => {
    let start = 0;
    const end = recommendation.matchScore;
    const duration = 1000; // 1 second
    const increment = end / (duration / 16); // 60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayScore(end);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [recommendation.matchScore]);

  const getScoreColor = (score) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressColor = (score) => {
    if (score >= 75) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
      onClick={() => navigate(`/career/${recommendation.careerId}`, { 
        state: { personalizedRoadmap: recommendation.personalizedRoadmap }
      })}
    >
      {/* Match Score Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">{recommendation.title}</h3>
            <p className="text-blue-100 text-sm">{recommendation.category}</p>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${getScoreColor(recommendation.matchScore)} bg-white rounded-lg px-3 py-1`}>
              {displayScore}%
            </div>
            <p className="text-xs text-blue-100 mt-1">Match Score</p>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        {/* Eligibility Badge */}
        <div className="mb-4">
          <EligibilityBadge level={recommendation.eligibilityLevel} />
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Match Strength</span>
            <span>{recommendation.matchScore}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${recommendation.matchScore}%` }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className={`h-3 rounded-full ${getProgressColor(recommendation.matchScore)}`}
            />
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {recommendation.description}
        </p>

        {/* Why This Matches - Explanation Panel */}
        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Why this career matches you
          </h4>
          
          <div className="space-y-2 text-sm">
            {/* Stream Match */}
            {recommendation.matchExplanation.streamMatch && (
              <div className="flex items-start">
                <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{recommendation.matchExplanation.streamDetails}</span>
              </div>
            )}

            {/* Education Match */}
            {recommendation.matchExplanation.educationMatch && (
              <div className="flex items-start">
                <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{recommendation.matchExplanation.educationDetails}</span>
              </div>
            )}

            {/* Skill Matches */}
            {recommendation.matchExplanation.skillMatchCount > 0 && (
              <div className="flex items-start">
                <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">
                  {recommendation.matchExplanation.skillMatchCount} skill{recommendation.matchExplanation.skillMatchCount > 1 ? 's' : ''} match
                  {recommendation.matchExplanation.skillMatches.length > 0 && 
                    `: ${recommendation.matchExplanation.skillMatches.slice(0, 3).join(', ')}`
                  }
                </span>
              </div>
            )}

            {/* Goal Alignment */}
            {recommendation.matchExplanation.goalAlignment && (
              <div className="flex items-start">
                <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{recommendation.matchExplanation.goalDetails}</span>
              </div>
            )}
          </div>
        </div>

        {/* Missing Skills Warning */}
        {recommendation.missingSkills && recommendation.missingSkills.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
            <div className="flex">
              <svg className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-sm font-medium text-yellow-800">Skills to develop:</p>
                <p className="text-sm text-yellow-700 mt-1">
                  {recommendation.missingSkills.slice(0, 5).join(', ')}
                  {recommendation.missingSkills.length > 5 && ` +${recommendation.missingSkills.length - 5} more`}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Score Breakdown */}
        <div className="border-t pt-4">
          <p className="text-xs text-gray-500 mb-2">Score Breakdown:</p>
          <div className="grid grid-cols-5 gap-2 text-center">
            <div>
              <div className="text-xs font-semibold text-gray-700">{recommendation.scoreBreakdown.stream}</div>
              <div className="text-xs text-gray-500">Stream</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-700">{recommendation.scoreBreakdown.education}</div>
              <div className="text-xs text-gray-500">Education</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-700">{recommendation.scoreBreakdown.skills}</div>
              <div className="text-xs text-gray-500">Skills</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-700">{recommendation.scoreBreakdown.interest}</div>
              <div className="text-xs text-gray-500">Interest</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-700">{recommendation.scoreBreakdown.goal}</div>
              <div className="text-xs text-gray-500">Goal</div>
            </div>
          </div>
        </div>

        {/* View Details Button */}
        <button className="w-full mt-4 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 font-medium flex items-center justify-center">
          View Personalized Roadmap
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

export default MatchCard;
