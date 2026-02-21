import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center px-4"
      >
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-4">
          FutureFlow
        </h1>
        <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg">
          Your complete end-to-end career roadmap platform. 
          Discover personalized paths, track progress, and achieve your career goals.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/login')}
          className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition duration-300"
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  );
}

export default Landing;
