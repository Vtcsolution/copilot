// frontend/src/admin/pages/Settings.jsx
import React, { useState } from 'react';
import { adminAPI } from '../api/adminApi';

const Settings = () => {
  const [adminKey, setAdminKey] = useState('');

  const handleUpdateAdminKey = () => {
    alert('Admin key update feature will be implemented in next version.\n\nDefault key: admin123');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
      
      <div className="bg-white rounded-lg shadow p-6 max-w-md">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Admin Settings</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Admin Key
          </label>
          <input
            type="password"
            value="admin123"
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
          />
          <p className="text-xs text-gray-500 mt-1">Default admin key for development</p>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            New Admin Key
          </label>
          <input
            type="password"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Enter new admin key"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
          />
        </div>
        
        <button
          onClick={handleUpdateAdminKey}
          className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
        >
          Update Admin Key
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6 max-w-md mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">System Info</h2>
        <div className="space-y-2 text-sm">
          <p><strong>Version:</strong> 2.0.0</p>
          <p><strong>Milestone:</strong> 2 - Career Matching & Admin Panel</p>
          <p><strong>Database:</strong> MongoDB</p>
          <p><strong>Backend:</strong> Node.js + Express</p>
          <p><strong>Frontend:</strong> React + Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;