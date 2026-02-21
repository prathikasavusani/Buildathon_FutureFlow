import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Splash from './pages/Splash';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Explore from './pages/Explore';
import CareerDetail from './pages/CareerDetail';
import MyCareerPath from './pages/MyCareerPath';
import Recommendations from './pages/Recommendations';
import RoadmapDetail from './pages/RoadmapDetail';
import SavedPaths from './pages/SavedPaths';
import Community from './pages/Community';
import QuestionDetail from './pages/QuestionDetail';
import AdminDashboard from './pages/AdminDashboard';
import PrivateRoute from './components/PrivateRoute';
import ToastContainer from './components/Toast';
import Chatbot from './components/Chatbot';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [userRole, setUserRole] = useState(localStorage.getItem('role'));
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <Splash />;
  }

  return (
    <>
      <ToastContainer />
      <Chatbot />
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/landing" element={<Landing />} />
          <Route path="/login" element={<Login setAuth={setIsAuthenticated} setRole={setUserRole} />} />
          <Route path="/signup" element={<Signup setAuth={setIsAuthenticated} setRole={setUserRole} />} />
          
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/explore" element={<PrivateRoute><Explore /></PrivateRoute>} />
          <Route path="/career/:id" element={<PrivateRoute><CareerDetail /></PrivateRoute>} />
          <Route path="/my-career-path" element={<PrivateRoute><MyCareerPath /></PrivateRoute>} />
          <Route path="/recommendations" element={<PrivateRoute><Recommendations /></PrivateRoute>} />
          <Route path="/roadmap/:id" element={<PrivateRoute><RoadmapDetail /></PrivateRoute>} />
          <Route path="/saved-paths" element={<PrivateRoute><SavedPaths /></PrivateRoute>} />
          <Route path="/community" element={<PrivateRoute><Community /></PrivateRoute>} />
          <Route path="/community/:id" element={<PrivateRoute><QuestionDetail /></PrivateRoute>} />
          
          <Route path="/admin" element={<PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>} />
          
          <Route path="/" element={<Navigate to="/landing" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
