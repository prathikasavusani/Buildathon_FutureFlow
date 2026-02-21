import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from '../components/Toast';
import api from '../utils/api';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddRoadmap, setShowAddRoadmap] = useState(false);
  const [roadmapData, setRoadmapData] = useState({
    title: '',
    category: '',
    stream: 'MPC',
    description: '',
    workType: ['private'],
    totalDuration: ''
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get('/admin/users');
        setUsers(data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleAddRoadmap = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/roadmap', roadmapData);
      toast.success('Roadmap added successfully! ✅');
      setShowAddRoadmap(false);
      setRoadmapData({
        title: '',
        category: '',
        stream: 'MPC',
        description: '',
        workType: ['private'],
        totalDuration: ''
      });
    } catch (err) {
      toast.error('Failed to add roadmap');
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

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Total Users
            </h3>
            <p className="text-4xl font-bold text-blue-600">{users.length}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Actions
            </h3>
            <button
              onClick={() => setShowAddRoadmap(!showAddRoadmap)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
            >
              {showAddRoadmap ? 'Cancel' : 'Add New Roadmap'}
            </button>
          </div>
        </div>

        {showAddRoadmap && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Add New Career Roadmap
            </h2>
            <form onSubmit={handleAddRoadmap} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={roadmapData.title}
                onChange={(e) => setRoadmapData({...roadmapData, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={roadmapData.category}
                onChange={(e) => setRoadmapData({...roadmapData, category: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <select
                value={roadmapData.stream}
                onChange={(e) => setRoadmapData({...roadmapData, stream: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="MPC">MPC</option>
                <option value="BiPC">BiPC</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts">Arts</option>
                <option value="Any">Any</option>
              </select>
              <textarea
                placeholder="Description"
                value={roadmapData.description}
                onChange={(e) => setRoadmapData({...roadmapData, description: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                required
              />
              <input
                type="text"
                placeholder="Total Duration (e.g., 4-5 years)"
                value={roadmapData.totalDuration}
                onChange={(e) => setRoadmapData({...roadmapData, totalDuration: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button 
                type="submit" 
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300"
              >
                Add Roadmap
              </button>
            </form>
          </motion.div>
        )}

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Registered Users
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-3 text-gray-700">Email</th>
                  <th className="text-left p-3 text-gray-700">Role</th>
                  <th className="text-left p-3 text-gray-700">Created At</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-3 text-gray-600">{user.email}</td>
                    <td className="p-3 text-gray-600 capitalize">{user.role}</td>
                    <td className="p-3 text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

export default AdminDashboard;
