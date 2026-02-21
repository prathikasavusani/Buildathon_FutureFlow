import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Lazy load components to avoid blocking
import Splash from './pages/Splash';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Recommendations from './pages/Recommendations';
import RoadmapDetail from './pages/RoadmapDetail';
import SavedPaths from './pages/SavedPaths';
import ProgressTracker from './pages/ProgressTracker';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [userRole, setUserRole] = useState(localStorage.getItem('role'));
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const PrivateRoute = ({ children, adminOnly }) => {
    if (!isAuthenticated) return <Navigate to="/login" />;
    if (adminOnly && userRole !== 'admin') return <Navigate to="/dashboard" />;
    return children;
  };

  if (showSplash) {
    return <Splash />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Routes>
          <Route path="/landing" element={<Landing />} />
          <Route path="/login" element={<Login setAuth={setIsAuthenticated} setRole={setUserRole} />} />
          <Route path="/signup" element={<Signup setAuth={setIsAuthenticated} setRole={setUserRole} />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/recommendations" element={<PrivateRoute><Recommendations darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/roadmap/:id" element={<PrivateRoute><RoadmapDetail darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/saved-paths" element={<PrivateRoute><SavedPaths darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/progress" element={<PrivateRoute><ProgressTracker darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/admin" element={<PrivateRoute adminOnly><AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} /></PrivateRoute>} />
          <Route path="/" element={<Navigate to="/landing" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
