// frontend/src/pages/Dashboard.jsx - Add auth check at top
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileAPI } from '../services/api';
import { authAPI } from '../services/authApi';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Check authentication FIRST
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    
    console.log('Dashboard - token:', !!token);
    console.log('Dashboard - user:', !!user);
    
    if (!token || !user) {
      console.log('Not authenticated, redirecting to login');
      navigate('/login', { replace: true });
      return;
    }
    
    // Get user name
    if (user) {
      try {
        const userData = JSON.parse(user);
        setUserName(userData.name || userData.email?.split('@')[0] || 'User');
      } catch (e) {
        setUserName('User');
      }
    }
    
    fetchUserProfile();
  }, [navigate]);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      const savedProfile = localStorage.getItem('careerCopilotProfile');
      
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStartAssessment = () => {
    navigate('/questions');
  };

  const handleViewResults = () => {
    if (profile) {
      navigate('/results');
    } else {
      navigate('/questions');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {userName}!</h1>
          <p className="text-gray-600 mt-2">Your AI-powered career journey</p>
        </div>

        {!profile ? (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Career Profile Yet</h2>
            <p className="text-gray-600 mb-6">
              Complete your career assessment to get personalized recommendations
            </p>
            <button 
              onClick={handleStartAssessment}
              className="px-6 py-3 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
            >
              Start Assessment →
            </button>
          </div>
        ) : (
          <div>
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-medium text-gray-900">Your Profile</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Skills</label>
                    <p className="text-gray-900">{profile.skills}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Interests</label>
                    <p className="text-gray-900">{profile.interests}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Target Position</label>
                    <p className="text-gray-900">{profile.goalJob}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Experience Level</label>
                    <p className="text-gray-900 capitalize">{profile.experienceLevel}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button 
                onClick={handleViewResults}
                className="px-6 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
              >
                View Recommendations →
              </button>
              <button 
                onClick={handleStartAssessment}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
              >
                Update Assessment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;