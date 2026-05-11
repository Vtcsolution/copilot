// frontend/src/pages/QuestionForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileAPI } from '../services/api';
import { authAPI } from '../services/authApi';
import { careerAPI } from '../services/careerApi';

const QuestionForm = ({ setUserProfile }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [careersList, setCareersList] = useState([]);
  const [loadingCareers, setLoadingCareers] = useState(true);
  const [selectedCareerData, setSelectedCareerData] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    skills: '',
    interests: '',
    goalJob: '',
    experienceLevel: 'beginner',
    averageSalary: '',
    growthRate: '',
    commonRoles: ''
  });

  useEffect(() => {
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }
    fetchCareers();
  }, [navigate]);

  const fetchCareers = async () => {
    setLoadingCareers(true);
    try {
      const response = await careerAPI.getAllCareers();
      if (response.data.success) {
        setCareersList(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching careers:', error);
    } finally {
      setLoadingCareers(false);
    }
  };

  const handleCareerSelect = async (e) => {
    const careerTitle = e.target.value;
    setFormData(prev => ({ ...prev, title: careerTitle }));
    
    if (careerTitle) {
      // Find selected career from the list
      const selectedCareer = careersList.find(c => c.title === careerTitle);
      if (selectedCareer) {
        setSelectedCareerData(selectedCareer);
        setFormData(prev => ({
          ...prev,
          skills: selectedCareer.requiredSkills?.join(', ') || '',
          interests: selectedCareer.interests?.join(', ') || '',
          goalJob: selectedCareer.title,
          averageSalary: selectedCareer.averageSalary || '',
          growthRate: selectedCareer.growthRate || '',
          commonRoles: selectedCareer.commonRoles?.join(', ') || ''
        }));
      }
    } else {
      setSelectedCareerData(null);
      setFormData({
        title: '',
        skills: '',
        interests: '',
        goalJob: '',
        experienceLevel: 'beginner',
        averageSalary: '',
        growthRate: '',
        commonRoles: ''
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title) {
      setError('Please select a career');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const profileToSave = {
        skills: formData.skills,
        interests: formData.interests,
        goalJob: formData.goalJob,
        experienceLevel: formData.experienceLevel
      };
      
      const response = await profileAPI.saveProfile(profileToSave);
      if (response.data.success) {
        const profileData = {
          ...profileToSave,
          profileId: response.data.profileId,
          createdAt: response.data.createdAt,
          selectedCareer: selectedCareerData
        };
        setUserProfile(profileData);
        localStorage.setItem('careerCopilotProfile', JSON.stringify(profileData));
        navigate('/results');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save profile');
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
            <p className="text-gray-600">Select a career to see detailed information and get personalized insights</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Career Title Dropdown - ONLY USER INPUT */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Your Career <span className="text-red-500">*</span>
              </label>
              {loadingCareers ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
                  <span className="text-sm text-gray-500">Loading careers...</span>
                </div>
              ) : (
                <select
                  value={formData.title}
                  onChange={handleCareerSelect}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 bg-white"
                  disabled={loading}
                >
                  <option value="">-- Select a career --</option>
                  {careersList.map((career) => (
                    <option key={career._id} value={career.title}>
                      {career.title}
                    </option>
                  ))}
                </select>
              )}
              <p className="text-xs text-gray-500 mt-1">All career information will auto-populate when you select</p>
            </div>

            {/* Auto-populated Fields (Read-only/Editable) */}
            {selectedCareerData && (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Required Skills
                  </label>
                  <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-md">
                    {selectedCareerData.requiredSkills?.map((skill, index) => (
                      <span key={index} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Average Salary
                    </label>
                    <input
                      type="text"
                      name="averageSalary"
                      value={formData.averageSalary}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Growth Rate
                    </label>
                    <input
                      type="text"
                      name="growthRate"
                      value={formData.growthRate}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Common Job Titles
                  </label>
                  <input
                    type="text"
                    name="commonRoles"
                    value={formData.commonRoles}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                  />
                </div>
              </>
            )}

            {/* Experience Level - User selects */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Experience Level
              </label>
              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 bg-white"
                disabled={loading}
              >
                <option value="beginner">Beginner (0-1 years)</option>
                <option value="intermediate">Intermediate (2-4 years)</option>
                <option value="advanced">Advanced (5+ years)</option>
              </select>
            </div>

            <button 
              type="submit" 
              disabled={loading || !formData.title}
              className="w-full px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Get Career Insights →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuestionForm;