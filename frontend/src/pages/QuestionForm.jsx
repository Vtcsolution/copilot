// frontend/src/pages/QuestionForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const QuestionForm = ({ setUserProfile }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    skills: '',
    interests: '',
    goalJob: '',
    experienceLevel: 'beginner'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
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
    
    try {
      const response = await api.saveProfile(formData);
      
      if (response.data.success) {
        setUserProfile({
          ...formData,
          profileId: response.data.profileId,
          createdAt: response.data.createdAt
        });
        
        localStorage.setItem('careerCopilotProfile', JSON.stringify({
          ...formData,
          profileId: response.data.profileId,
          createdAt: response.data.createdAt
        }));
        
        navigate('/confirmation');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      setError('Failed to save profile. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Assessment</h1>
            <p className="text-gray-600">Complete the form below to receive personalized recommendations</p>
          </div>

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
              <p className="text-xs text-gray-500 mt-1">List your skills separated by commas</p>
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

            <button 
              type="submit" 
              disabled={loading}
              className="w-full px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Submit Assessment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuestionForm;