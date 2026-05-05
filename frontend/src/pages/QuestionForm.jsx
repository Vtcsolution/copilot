// frontend/src/pages/QuestionForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileAPI } from '../services/api';
import { authAPI } from '../services/authApi';
import { careerAPI } from '../services/careerApi';
import SkillsDropdown from '../component/SkillsDropdown';
import InterestsDropdown from '../component/InterestsDropdown';
import GoalJobsDropdown from '../component/GoalJobsDropdown';

const QuestionForm = ({ setUserProfile }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [skillsList, setSkillsList] = useState([]);
  const [interestsList, setInterestsList] = useState([]);
  const [goalJobsList, setGoalJobsList] = useState([]);
  
  const [loadingSkills, setLoadingSkills] = useState(true);
  const [loadingInterests, setLoadingInterests] = useState(true);
  const [loadingGoalJobs, setLoadingGoalJobs] = useState(true);
  
  const [formData, setFormData] = useState({
    skills: '',
    interests: '',
    goalJob: '',
    experienceLevel: 'beginner'
  });

  useEffect(() => {
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }
    fetchAllData();
  }, [navigate]);

  const fetchAllData = async () => {
    fetchSkills();
    fetchInterests();
    fetchGoalJobs();
  };

  const fetchSkills = async () => {
    setLoadingSkills(true);
    try {
      const response = await careerAPI.getAllSkills();
      if (response.data.success) setSkillsList(response.data.data);
    } catch (error) { console.error('Error fetching skills:', error); }
    finally { setLoadingSkills(false); }
  };

  const fetchInterests = async () => {
    setLoadingInterests(true);
    try {
      const response = await careerAPI.getAllInterests();
      if (response.data.success) setInterestsList(response.data.data);
    } catch (error) { console.error('Error fetching interests:', error); }
    finally { setLoadingInterests(false); }
  };

  const fetchGoalJobs = async () => {
    setLoadingGoalJobs(true);
    try {
      const response = await careerAPI.getAllGoalJobs();
      if (response.data.success) setGoalJobsList(response.data.data);
    } catch (error) { console.error('Error fetching goal jobs:', error); }
    finally { setLoadingGoalJobs(false); }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.skills.trim()) setError('Please select your skills');
    else if (!formData.interests.trim()) setError('Please select your interests');
    else if (!formData.goalJob.trim()) setError('Please select your target position');
    else {
      setLoading(true);
      try {
        const response = await profileAPI.saveProfile(formData);
        if (response.data.success) {
          const profileData = { ...formData, profileId: response.data.profileId, createdAt: response.data.createdAt };
          setUserProfile(profileData);
          localStorage.setItem('careerCopilotProfile', JSON.stringify(profileData));
          navigate('/results');
        }
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to save profile');
      } finally { setLoading(false); }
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

          {error && (<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md"><p className="text-red-600 text-sm">{error}</p></div>)}

          <form onSubmit={handleSubmit}>
            {/* Skills Dropdown */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Technical Skills</label>
              {loadingSkills ? (<div className="flex items-center gap-2"><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div><span className="text-sm text-gray-500">Loading skills...</span></div>) : (
                <SkillsDropdown value={formData.skills} onChange={handleChange} placeholder="Select your skills..." disabled={loading} skillsList={skillsList} />
              )}
              <p className="text-xs text-gray-500 mt-1">Select multiple skills from the dropdown</p>
            </div>

            {/* Interests Dropdown */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Professional Interests</label>
              {loadingInterests ? (<div className="flex items-center gap-2"><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div><span className="text-sm text-gray-500">Loading interests...</span></div>) : (
                <InterestsDropdown value={formData.interests} onChange={handleChange} placeholder="Select your interests..." disabled={loading} interestsList={interestsList} />
              )}
              <p className="text-xs text-gray-500 mt-1">Select your areas of interest</p>
            </div>

            {/* Goal Jobs Dropdown */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Position</label>
              {loadingGoalJobs ? (<div className="flex items-center gap-2"><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div><span className="text-sm text-gray-500">Loading positions...</span></div>) : (
                <GoalJobsDropdown value={formData.goalJob} onChange={handleChange} placeholder="Select your target position..." disabled={loading} goalJobsList={goalJobsList} />
              )}
            </div>

            {/* Experience Level */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 bg-white" disabled={loading}>
                <option value="beginner">Beginner (0-1 years)</option>
                <option value="intermediate">Intermediate (2-4 years)</option>
                <option value="advanced">Advanced (5+ years)</option>
              </select>
            </div>

            <button type="submit" disabled={loading} className="w-full px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition disabled:opacity-50">
              {loading ? 'Processing...' : 'Get Recommendations →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuestionForm;