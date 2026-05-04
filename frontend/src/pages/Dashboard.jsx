// frontend/src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    setLoading(true);
    setError('');
    
    try {
      // First try to get profile from localStorage
      const savedProfile = localStorage.getItem('careerCopilotProfile');
      
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
        
        // Optionally fetch latest data from backend
        if (parsedProfile.profileId) {
          try {
            const response = await api.getProfile(parsedProfile.profileId);
            if (response.data.success) {
              setProfile(response.data.data);
              // Update localStorage with fresh data
              localStorage.setItem('careerCopilotProfile', JSON.stringify(response.data.data));
            }
          } catch (err) {
            console.log('Using cached profile data');
          }
        }
      } else {
        setError('No profile found. Please complete the assessment first.');
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      setError('Failed to load profile data.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProfile = () => {
    navigate('/edit', { state: { profile } });
  };

  const handleDeleteProfile = async () => {
    if (!profile.profileId) return;
    
    if (window.confirm('Are you sure you want to delete your profile? This action cannot be undone.')) {
      try {
        await api.deleteProfile(profile.profileId);
        localStorage.removeItem('careerCopilotProfile');
        navigate('/');
      } catch (error) {
        console.error('Error deleting profile:', error);
        alert('Failed to delete profile');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading profile data...</p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Profile Data</h2>
            <p className="text-gray-600 mb-6">{error || 'Please complete the career assessment first.'}</p>
            <button 
              onClick={() => navigate('/questions')}
              className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
            >
              Start Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">View and manage your career profile</p>
        </div>

        {/* Profile Information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-900">Profile Information</h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Skills</label>
                <p className="text-gray-900">{profile.skills || 'Not specified'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Interests</label>
                <p className="text-gray-900">{profile.interests || 'Not specified'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Target Position</label>
                <p className="text-gray-900">{profile.goalJob || 'Not specified'}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Experience Level</label>
                <p className="text-gray-900 capitalize">{profile.experienceLevel || 'Not specified'}</p>
              </div>
              
              {profile.profileId && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-500 mb-1">Profile ID</label>
                  <p className="text-gray-500 text-sm font-mono">{profile.profileId}</p>
                </div>
              )}
              
              {profile.createdAt && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Created</label>
                  <p className="text-gray-600 text-sm">{new Date(profile.createdAt).toLocaleString()}</p>
                </div>
              )}
              
              {profile.updatedAt && (
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Last Updated</label>
                  <p className="text-gray-600 text-sm">{new Date(profile.updatedAt).toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Career Recommendations Section - Coming in Milestone 2 */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-900">Career Recommendations</h2>
          </div>
          
          <div className="p-6 text-center">
            <p className="text-gray-600 mb-4">
              Career matching and skill gap analysis will be available in Milestone 2.
            </p>
            <div className="bg-gray-50 rounded-md p-4">
              <p className="text-sm text-gray-500">
                Based on your profile, the system will analyze:
              </p>
              <ul className="mt-2 text-sm text-gray-600 space-y-1">
                <li>• Skills alignment with target position</li>
                <li>• Missing skills for career progression</li>
                <li>• Recommended learning paths</li>
                <li>• AI-powered career advice</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={handleEditProfile}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
          >
            Edit Profile
          </button>
          
          <button 
            onClick={handleDeleteProfile}
            className="px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition"
          >
            Delete Profile
          </button>
          
          <button 
            onClick={() => navigate('/questions')}
            className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
          >
            New Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;