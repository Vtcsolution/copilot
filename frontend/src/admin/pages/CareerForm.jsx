// frontend/src/admin/pages/CareerForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminAPI } from '../api/adminApi';

const CareerForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [autoFetching, setAutoFetching] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: [],
    interests: [],
    experienceLevels: ['beginner'],
    averageSalary: '',
    growthRate: '',
    commonRoles: [],
  });

  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [roleInput, setRoleInput] = useState('');

  useEffect(() => {
    if (isEdit) {
      fetchCareerData();
    }
  }, [isEdit]);

  const fetchCareerData = async () => {
    setFetching(true);
    try {
      const response = await adminAPI.getCareer(id);
      if (response.data.success) {
        const career = response.data.data;
        setFormData({
          title: career.title || '',
          description: career.description || '',
          requiredSkills: career.requiredSkills || [],
          interests: career.interests || [],
          experienceLevels: career.experienceLevels || ['beginner'],
          averageSalary: career.averageSalary || '',
          growthRate: career.growthRate || '',
          commonRoles: career.commonRoles || [],
        });
      }
    } catch (error) {
      console.error('Error fetching career:', error);
      setError('Failed to fetch career data');
    } finally {
      setFetching(false);
    }
  };

  const handleAutoFetch = async () => {
    if (!formData.title.trim()) {
      setError('Please enter a career title first');
      return;
    }

    setAutoFetching(true);
    setError('');
    
    try {
      const response = await adminAPI.autoFetchCareerData(formData.title);
      
      if (response.data.success) {
        const fetchedData = response.data.data;
        
        setFormData(prev => ({
          ...prev,
          description: fetchedData.description || prev.description,
          requiredSkills: fetchedData.requiredSkills || prev.requiredSkills,
          interests: fetchedData.interests || prev.interests,
          averageSalary: fetchedData.averageSalary || prev.averageSalary,
          growthRate: fetchedData.growthRate || prev.growthRate,
          commonRoles: fetchedData.commonRoles || prev.commonRoles,
        }));
        
        setSuccess('Data auto-fetched successfully! Review and edit if needed.');
      }
    } catch (error) {
      console.error('Auto-fetch error:', error);
      setError(error.response?.data?.message || 'Failed to auto-fetch data. Please fill manually.');
    } finally {
      setAutoFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleExperienceChange = (e) => {
    const options = Array.from(e.target.selectedOptions, option => option.value);
    setFormData(prev => ({ ...prev, experienceLevels: options }));
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.requiredSkills.includes(skillInput.trim())) {
      setFormData(prev => ({
        ...prev,
        requiredSkills: [...prev.requiredSkills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      requiredSkills: prev.requiredSkills.filter(s => s !== skill)
    }));
  };

  const addInterest = () => {
    if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, interestInput.trim()]
      }));
      setInterestInput('');
    }
  };

  const removeInterest = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  const addRole = () => {
    if (roleInput.trim() && !formData.commonRoles.includes(roleInput.trim())) {
      setFormData(prev => ({
        ...prev,
        commonRoles: [...prev.commonRoles, roleInput.trim()]
      }));
      setRoleInput('');
    }
  };

  const removeRole = (role) => {
    setFormData(prev => ({
      ...prev,
      commonRoles: prev.commonRoles.filter(r => r !== role)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (!formData.title.trim()) {
      setError('Career title is required');
      setLoading(false);
      return;
    }

    try {
      if (isEdit) {
        await adminAPI.updateCareer(id, formData);
        setSuccess('Career updated successfully!');
        setTimeout(() => navigate('/admin/careers'), 1500);
      } else {
        await adminAPI.createCareer(formData);
        setSuccess('Career created successfully with AI-powered data!');
        setTimeout(() => navigate('/admin/careers'), 1500);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save career');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading career data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-0">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
        {isEdit ? 'Edit Career' : 'Add New Career'}
      </h1>
      
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-green-600 text-sm">{success}</p>
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}
      
      {/* Auto-Fetch Banner - Responsive */}
      {!isEdit && (
        <div className="mb-5 sm:mb-6 p-3 sm:p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-purple-800">AI Auto-Fetch</h3>
              <p className="text-xs text-purple-600 mt-1">
                Enter a career title and click "Auto-Fetch" to get salary, skills, and growth rate from live market data.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAutoFetch}
              disabled={autoFetching || !formData.title.trim()}
              className="w-full sm:w-auto px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
            >
              {autoFetching ? 'Fetching Data...' : 'Auto-Fetch Data'}
            </button>
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 sm:p-6 space-y-4 sm:space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Career Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="e.g., Digital Marketing Specialist"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">
            {!isEdit && "Enter title and click 'Auto-Fetch' to get market data automatically"}
          </p>
        </div>
        
        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Describe the career role, responsibilities, and requirements..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">Will be auto-filled if left empty</p>
        </div>
        
        {/* Required Skills - Responsive */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Required Skills</label>
          <div className="flex flex-col sm:flex-row gap-2 mb-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="e.g., JavaScript"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm"
            >
              Add Skill
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px]">
            {formData.requiredSkills.map((skill, index) => (
              <span key={index} className="bg-gray-100 px-2 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1 sm:gap-2">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} className="text-red-500 hover:text-red-700">×</button>
              </span>
            ))}
            {formData.requiredSkills.length === 0 && (
              <p className="text-xs text-gray-400 italic">Will be auto-filled from market data</p>
            )}
          </div>
        </div>
        
        {/* Interests - Responsive */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Interests / Categories</label>
          <div className="flex flex-col sm:flex-row gap-2 mb-2">
            <input
              type="text"
              value={interestInput}
              onChange={(e) => setInterestInput(e.target.value)}
              placeholder="e.g., Web Development"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
            />
            <button
              type="button"
              onClick={addInterest}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm"
            >
              Add Interest
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px]">
            {formData.interests.map((interest, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1 sm:gap-2">
                {interest}
                <button type="button" onClick={() => removeInterest(interest)} className="text-red-500 hover:text-red-700">×</button>
              </span>
            ))}
            {formData.interests.length === 0 && (
              <p className="text-xs text-gray-400 italic">Add interests or auto-fetch will populate</p>
            )}
          </div>
        </div>
        
        {/* Experience Levels */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Experience Levels</label>
          <select
            multiple
            value={formData.experienceLevels}
            onChange={handleExperienceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
            size="3"
          >
            <option value="beginner">Beginner (0-1 years)</option>
            <option value="intermediate">Intermediate (2-4 years)</option>
            <option value="advanced">Advanced (5+ years)</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple levels</p>
        </div>
        
        {/* Salary & Growth - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Average Salary</label>
            <input
              type="text"
              name="averageSalary"
              value={formData.averageSalary}
              onChange={handleChange}
              placeholder="$50,000 - $80,000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">Auto-fetches from market data</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Growth Rate</label>
            <input
              type="text"
              name="growthRate"
              value={formData.growthRate}
              onChange={handleChange}
              placeholder="15%"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">Auto-fetches from market data</p>
          </div>
        </div>
        
        {/* Common Roles - Responsive */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Common Job Titles</label>
          <div className="flex flex-col sm:flex-row gap-2 mb-2">
            <input
              type="text"
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value)}
              placeholder="e.g., SEO Specialist"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())}
            />
            <button
              type="button"
              onClick={addRole}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm"
            >
              Add Role
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px]">
            {formData.commonRoles.map((role, index) => (
              <span key={index} className="bg-gray-100 px-2 py-1 rounded-full text-xs sm:text-sm flex items-center gap-1 sm:gap-2">
                {role}
                <button type="button" onClick={() => removeRole(role)} className="text-red-500 hover:text-red-700">×</button>
              </span>
            ))}
            {formData.commonRoles.length === 0 && (
              <p className="text-xs text-gray-400 italic">Will be auto-filled</p>
            )}
          </div>
        </div>
        
        {/* Auto-Fetch Info Box - Responsive */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-3 sm:p-4 rounded-lg border border-purple-100">
          <div className="flex flex-col sm:flex-row items-start gap-3">
            <div className="text-2xl sm:text-3xl">🤖</div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-gray-800 mb-1">AI-Powered Auto-Fetch</h4>
              <p className="text-xs text-gray-600">
                Simply enter a career title and click <strong>"Auto-Fetch Data"</strong>. Our AI will fetch:
              </p>
              <ul className="text-xs text-gray-600 mt-2 list-disc list-inside">
                <li>Current market salary range</li>
                <li>Job growth rate percentage</li>
                <li>Required skills from real job postings</li>
                <li>Common job titles in the industry</li>
                <li>Industry trends and description</li>
              </ul>
              <p className="text-xs text-green-600 mt-2">
                Data is fetched from live market sources and is always up-to-date!
              </p>
            </div>
          </div>
        </div>
        
        {/* Buttons - Responsive */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate('/admin/careers')}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm order-2 sm:order-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition text-sm order-1 sm:order-2 disabled:opacity-50"
          >
            {loading ? 'Saving...' : (isEdit ? 'Update Career' : 'Create Career')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CareerForm;