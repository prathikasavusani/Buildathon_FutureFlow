import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function CareerCard({ career }) {
  const navigate = useNavigate();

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

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Engineering':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        );
      case 'Medical':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        );
      case 'Technology':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        );
      case 'Commerce':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V8m8 0V6a2 2 0 00-2-2H10a2 2 0 00-2 2v2m0 0h8" />
          </svg>
        );
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            {getCategoryIcon(career.category)}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 line-clamp-1">
              {career.title}
            </h3>
            <p className="text-sm text-gray-500">{career.category}</p>
          </div>
        </div>
        {career.averageSalary && (
          <div className="text-right">
            <p className="text-sm text-gray-500">Avg. Salary</p>
            <p className="text-lg font-semibold text-green-600">{career.averageSalary}</p>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {career.description}
      </p>

      {/* Stream & Duration */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-wrap gap-2">
          {career.stream && career.stream.length > 0 && (
            career.stream.map((stream, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-full text-xs text-white ${getStreamColor([stream])}`}
              >
                {stream}
              </span>
            ))
          )}
        </div>
        <div className="flex items-center text-gray-500 text-sm">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {career.duration}
        </div>
      </div>

      {/* Job Opportunities */}
      {career.jobOpportunities && career.jobOpportunities.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">Job Opportunities:</p>
          <div className="flex flex-wrap gap-1">
            {career.jobOpportunities.slice(0, 3).map((job, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
              >
                {job}
              </span>
            ))}
            {career.jobOpportunities.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                +{career.jobOpportunities.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={() => navigate(`/career/${career._id}`)}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center space-x-2"
      >
        <span>View Career Path</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </motion.div>
  );
}

export default CareerCard;