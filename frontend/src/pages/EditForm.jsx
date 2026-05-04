// frontend/src/pages/EditForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';

const EditForm = ({ profile: propProfile, onUpdate }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    skills: '',
    interests: '',
    goalJob: '',
    experienceLevel: 'beginner'
  });

  // Get profile from props or location state
  const profile = propProfile || location.state?.profile;

  useEffect(() => {
    if (profile) {
      setFormData({
        skills: profile.skills || '',
        interests: profile.interests || '',
        goalJob: profile.goalJob || '',
        experienceLevel: profile.experienceLevel || 'beginner'
      });
    } else {
      // No profile, redirect to form
      navigate('/questions');
    }
  }, [profile, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.skills.trim()) {
      setError('Please enter your skills');
      return;
    }
    if (!formData.interests.trim()) {
      setError('Please enter your interests');
      return;
    }
    if (!formData.goalJob.trim()) {
      setError('Please enter your target position');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await api.updateProfile(profile.profileId, formData);
      
      if (response.data.success) {
        setSuccess('Profile updated successfully');
        
        const updatedProfile = {
          ...formData,
          profileId: profile.profileId,
          createdAt: profile.createdAt,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem('careerCopilotProfile', JSON.stringify(updatedProfile));
        
        if (onUpdate) {
          onUpdate(updatedProfile);
        }
        
        setTimeout(() => {
          navigate('/confirmation');
        }, 1500);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Profile</h1>
            <p className="text-gray-600">Update your career assessment information</p>
          </div>

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-600 text-sm">{success}</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Technical Skills
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Python, JavaScript, Data Analysis, Project Management"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900"
                disabled={loading}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Professional Interests
              </label>
              <input
                type="text"
                name="interests"
                value={formData.interests}
                onChange={handleChange}
                placeholder="Web development, Data science, Product management"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900"
                disabled={loading}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Position
              </label>
              <input
                type="text"
                name="goalJob"
                value={formData.goalJob}
                onChange={handleChange}
                placeholder="Full Stack Developer, Data Scientist, Product Manager"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900"
                disabled={loading}
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience Level
              </label>
              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 bg-white"
                disabled={loading}
              >
                <option value="beginner">Beginner (0-1 years)</option>
                <option value="intermediate">Intermediate (2-4 years)</option>
                <option value="advanced">Advanced (5+ years)</option>
              </select>
            </div>

            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => navigate('/confirmation')}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
                disabled={loading}
              >
                Cancel
              </button>
              
              <button 
                type="submit" 
                disabled={loading}
                className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditForm;