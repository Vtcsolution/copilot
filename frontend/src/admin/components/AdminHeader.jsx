// frontend/src/admin/components/AdminHeader.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../api/adminApi';

const AdminHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    adminAPI.logout();
    navigate('/admin/login');
  };

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center space-x-3">
          <h1 className="text-xl font-semibold">Career Copilot Admin</h1>
          <span className="text-xs bg-green-600 px-2 py-1 rounded">Admin Panel</span>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 rounded-md hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;