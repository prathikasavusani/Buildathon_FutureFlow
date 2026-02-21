import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Sidebar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
    { path: '/recommendations', label: 'My Roadmap', icon: '🎯' },
    { path: '/saved-paths', label: 'Saved Paths', icon: '💾' },
    { path: '/progress', label: 'Progress Tracker', icon: '📊' }
  ];

  return (
    <motion.div 
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="w-64 h-screen bg-white dark:bg-gray-800 shadow-lg fixed left-0 top-0 p-6 flex flex-col"
    >
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-8">FutureFlow</h1>
      
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="block px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition"
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </Link>
        ))}
        
        {role === 'admin' && (
          <Link
            to="/admin"
            className="block px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition"
          >
            <span className="mr-3">⚙️</span>
            Admin Panel
          </Link>
        )}
      </nav>

      <div className="space-y-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </motion.div>
  );
}

export default Sidebar;
