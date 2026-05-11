// frontend/src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileAPI } from '../services/api';
import { authAPI } from '../services/authApi';
import { careerAPI } from '../services/careerApi';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({
    skills: '',
    interests: '',
    goalJob: '',
    experienceLevel: 'beginner'
  });
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [recentCareers, setRecentCareers] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    
    if (!token || !user) {
      navigate('/login', { replace: true });
      return;
    }
    
    if (user) {
      try {
        const userData = JSON.parse(user);
        setUserName(userData.name || userData.email?.split('@')[0] || 'User');
        setUserEmail(userData.email || '');
      } catch (e) {
        setUserName('User');
      }
    }
    
    fetchUserProfile();
    fetchRecentCareers();
  }, [navigate]);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      const savedProfile = localStorage.getItem('careerCopilotProfile');
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
        setEditFormData({
          skills: parsedProfile.skills || '',
          interests: parsedProfile.interests || '',
          goalJob: parsedProfile.goalJob || '',
          experienceLevel: parsedProfile.experienceLevel || 'beginner'
        });
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentCareers = async () => {
    try {
      const response = await careerAPI.getAllCareers();
      if (response.data.success) {
        setRecentCareers(response.data.data.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching careers:', error);
    }
  };

  const handleUpdateProfile = async () => {
    if (!profile?.profileId) {
      alert('No profile found');
      return;
    }
    
    setSaving(true);
    setSuccessMsg('');
    
    try {
      const response = await profileAPI.updateProfile(profile.profileId, {
        skills: editFormData.skills,
        interests: editFormData.interests,
        goalJob: editFormData.goalJob,
        experienceLevel: editFormData.experienceLevel
      });
      
      if (response.data.success) {
        const updatedProfile = {
          ...editFormData,
          profileId: profile.profileId,
          createdAt: profile.createdAt,
          updatedAt: new Date().toISOString()
        };
        setProfile(updatedProfile);
        localStorage.setItem('careerCopilotProfile', JSON.stringify(updatedProfile));
        setSuccessMsg('Profile updated successfully!');
        setTimeout(() => {
          setShowEditModal(false);
          setSuccessMsg('');
        }, 1500);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProfile = async () => {
    if (!profile?.profileId) return;
    
    try {
      await profileAPI.deleteProfile(profile.profileId);
      localStorage.removeItem('careerCopilotProfile');
      setProfile(null);
      setShowDeleteConfirm(false);
      alert('Profile deleted successfully');
    } catch (error) {
      console.error('Error deleting profile:', error);
      alert('Failed to delete profile');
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, {userName}!</h1>
              <p className="text-gray-500 mt-1">{userEmail}</p>
              <p className="text-sm text-gray-400 mt-2">Your AI-powered career companion</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/results')}
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition text-sm"
              >
                View Insights
              </button>
              <button 
                onClick={() => setShowEditModal(true)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm"
                disabled={!profile}
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-gray-500 text-sm">Profile Status</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {profile ? 'Completed' : 'Pending'}
            </p>
            <p className={`text-xs mt-2 ${profile ? 'text-green-600' : 'text-orange-600'}`}>
              {profile ? '✓ Assessment done' : 'Complete assessment'}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-gray-500 text-sm">Career Match</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {profile?.goalJob ? 'Ready' : 'Not set'}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {profile?.goalJob || 'Select a career'}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-gray-500 text-sm">Experience Level</p>
            <p className="text-2xl font-bold capitalize text-gray-900 mt-1">
              {profile?.experienceLevel || 'Not set'}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {profile?.experienceLevel === 'beginner' ? '0-1 years' : 
               profile?.experienceLevel === 'intermediate' ? '2-4 years' : '5+ years'}
            </p>
          </div>
        </div>

        {!profile ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-5xl mb-4">📋</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No Career Profile Yet</h2>
            <p className="text-gray-500 mb-6">
              Complete your career assessment to get personalized recommendations
            </p>
            <button 
              onClick={handleStartAssessment}
              className="px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
            >
              Start Assessment →
            </button>
          </div>
        ) : (
          <>
            {/* Profile Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                <h2 className="text-base font-semibold text-gray-900">Your Career Profile</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Skills
                    </label>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {profile.skills?.split(',').map((skill, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Interests
                    </label>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {profile.interests?.split(',').map((interest, i) => (
                        <span key={i} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs">
                          {interest.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Target Position
                    </label>
                    <p className="text-gray-900 font-medium text-sm mt-1">{profile.goalJob}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                      Experience Level
                    </label>
                    <p className="text-gray-900 font-medium capitalize text-sm mt-1">{profile.experienceLevel}</p>
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 flex justify-between">
                <button 
                  onClick={() => setShowEditModal(true)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Edit Profile
                </button>
                <button 
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  Delete Profile
                </button>
              </div>
            </div>

            {/* Recommended Careers */}
            {recentCareers.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                  <h2 className="text-base font-semibold text-gray-900">Explore Other Careers</h2>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recentCareers.map((career) => (
                      <div key={career._id} className="border border-gray-100 rounded-lg p-3 hover:shadow-md transition">
                        <h3 className="font-medium text-gray-900 text-sm">{career.title}</h3>
                        <p className="text-xs text-gray-500 mt-1">{career.averageSalary}</p>
                        <button
                          onClick={() => {
                            setEditFormData({
                              ...editFormData,
                              goalJob: career.title
                            });
                            setShowEditModal(true);
                          }}
                          className="mt-2 text-xs text-blue-600 hover:text-blue-700"
                        >
                          Select This Career
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-center gap-3">
              <button 
                onClick={handleViewResults}
                className="px-5 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition text-sm"
              >
                View Career Insights
              </button>
              <button 
                onClick={handleStartAssessment}
                className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm"
              >
                Update Assessment
              </button>
            </div>
          </>
        )}
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-5 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Edit Profile</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            
            {successMsg && (
              <div className="m-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-600 text-sm">{successMsg}</p>
              </div>
            )}
            
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={editFormData.skills}
                  onChange={(e) => setEditFormData({...editFormData, skills: e.target.value})}
                  placeholder="e.g., JavaScript, React, Python"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-900 text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interests (comma separated)
                </label>
                <input
                  type="text"
                  value={editFormData.interests}
                  onChange={(e) => setEditFormData({...editFormData, interests: e.target.value})}
                  placeholder="e.g., Web Development, AI, Cloud"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-900 text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Position
                </label>
                <input
                  type="text"
                  value={editFormData.goalJob}
                  onChange={(e) => setEditFormData({...editFormData, goalJob: e.target.value})}
                  placeholder="e.g., Full Stack Developer"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-900 text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Experience Level
                </label>
                <select
                  value={editFormData.experienceLevel}
                  onChange={(e) => setEditFormData({...editFormData, experienceLevel: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-900 bg-white text-sm"
                >
                  <option value="beginner">Beginner (0-1 years)</option>
                  <option value="intermediate">Intermediate (2-4 years)</option>
                  <option value="advanced">Advanced (5+ years)</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-3 p-5 border-t border-gray-100">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateProfile}
                disabled={saving}
                className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition text-sm disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Profile?</h3>
              <p className="text-gray-500 text-sm mb-6">
                Are you sure you want to delete your career profile? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteProfile}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;