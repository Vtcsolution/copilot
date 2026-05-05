// frontend/src/admin/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../api/adminApi';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentCareers, setRecentCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    fetchRecentCareers();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getDashboardStats();
      if (response.data.success) {
        setStats(response.data.stats);
        setRecentUsers(response.data.recentUsers || []);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentCareers = async () => {
    try {
      const response = await adminAPI.getCareers();
      if (response.data.success) {
        setRecentCareers(response.data.data.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching recent careers:', error);
    }
  };

  const handleCardClick = (type) => {
    switch(type) {
      case 'totalCareers':
      case 'activeCareers':
      case 'inactiveCareers':
        navigate('/admin/careers');
        break;
      case 'totalUsers':
        navigate('/admin/users');
        break;
      default:
        break;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800"></div>
          <p className="mt-4 text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Total Careers', 
      value: stats?.totalCareers || 0, 
      type: 'totalCareers',
      bgColor: 'bg-white',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      iconColor: 'bg-blue-50',
      hoverBg: 'hover:bg-blue-50'
    },
    { 
      title: 'Active Careers', 
      value: stats?.activeCareers || 0, 
      type: 'activeCareers',
      bgColor: 'bg-white',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      iconColor: 'bg-green-50',
      hoverBg: 'hover:bg-green-50'
    },
    { 
      title: 'Total Users', 
      value: stats?.totalUsers || 0, 
      type: 'totalUsers',
      bgColor: 'bg-white',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      iconColor: 'bg-purple-50',
      hoverBg: 'hover:bg-purple-50'
    },
    { 
      title: 'Inactive Careers', 
      value: stats?.inactiveCareers || 0, 
      type: 'inactiveCareers',
      bgColor: 'bg-white',
      borderColor: 'border-gray-200',
      textColor: 'text-gray-600',
      iconColor: 'bg-gray-100',
      hoverBg: 'hover:bg-gray-50'
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-6">Overview of your career platform</p>
      
      {/* Stats Cards - Clickable */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {statCards.map((card, index) => (
          <div 
            key={index}
            onClick={() => handleCardClick(card.type)}
            className={`${card.bgColor} border ${card.borderColor} rounded-xl p-5 shadow-sm cursor-pointer transition-all duration-200 ${card.hoverBg} hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                <p className={`text-3xl font-bold ${card.textColor} mt-1`}>{card.value}</p>
              </div>
              <div className={`${card.iconColor} w-12 h-12 rounded-xl flex items-center justify-center`}>
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {card.title === 'Total Careers' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  )}
                  {card.title === 'Active Careers' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  )}
                  {card.title === 'Total Users' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  )}
                  {card.title === 'Inactive Careers' && (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  )}
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">Click to view details →</p>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h2 className="text-base font-semibold text-gray-800">Recent Users</h2>
            <p className="text-xs text-gray-500 mt-0.5">Latest registered users</p>
          </div>
          <div className="overflow-x-auto">
            {recentUsers.length > 0 ? (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skills</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Goal Job</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-3 text-sm text-gray-700">{user.skills?.substring(0, 30)}...</td>
                      <td className="px-6 py-3 text-sm text-gray-500">{user.goalJob}</td>
                      <td className="px-6 py-3 text-sm text-gray-400">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 text-sm">No users registered yet</p>
              </div>
            )}
          </div>
          <div className="px-6 py-3 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={() => navigate('/admin/users')}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium"
            >
              View All Users →
            </button>
          </div>
        </div>

        {/* Recent Careers */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h2 className="text-base font-semibold text-gray-800">Recent Careers</h2>
            <p className="text-xs text-gray-500 mt-0.5">Latest added career paths</p>
          </div>
          <div className="overflow-x-auto">
            {recentCareers.length > 0 ? (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skills Required</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentCareers.map((career) => (
                    <tr key={career._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-3 text-sm font-medium text-gray-800">{career.title}</td>
                      <td className="px-6 py-3 text-sm text-gray-500">{career.requiredSkills?.length || 0} skills</td>
                      <td className="px-6 py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          career.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {career.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 text-sm">No careers added yet</p>
              </div>
            )}
          </div>
          <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <button 
              onClick={() => navigate('/admin/careers')}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium"
            >
              Manage Careers →
            </button>
            <button 
              onClick={() => navigate('/admin/careers/new')}
              className="text-xs bg-gray-800 text-white px-3 py-1 rounded-md hover:bg-gray-700"
            >
              + Add New
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/admin/careers/new')}
            className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700 transition"
          >
            + Add New Career
          </button>
          <button
            onClick={() => navigate('/admin/users')}
            className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition"
          >
            View All Users
          </button>
          <button
            onClick={() => navigate('/admin/careers')}
            className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition"
          >
            Manage Careers
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;