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

  // Fetch career data if editing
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

  // Skills functions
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

  // Interests functions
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

  // Common Roles functions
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

    // Validation
    if (!formData.title.trim()) {
      setError('Career title is required');
      setLoading(false);
      return;
    }
    if (!formData.description.trim()) {
      setError('Description is required');
      setLoading(false);
      return;
    }
    if (formData.requiredSkills.length === 0) {
      setError('At least one required skill is required');
      setLoading(false);
      return;
    }
    if (formData.experienceLevels.length === 0) {
      setError('At least one experience level is required');
      setLoading(false);
      return;
    }
    if (!formData.averageSalary.trim()) {
      setError('Average salary is required');
      setLoading(false);
      return;
    }
    if (!formData.growthRate.trim()) {
      setError('Growth rate is required');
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
        setSuccess('Career created successfully!');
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
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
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
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Career Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="e.g., Frontend Developer"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
          />
        </div>
        
        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
            placeholder="Describe the career role, responsibilities, and requirements..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
          />
        </div>
        
        {/* Required Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Required Skills *</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="e.g., JavaScript"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Add Skill
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px]">
            {formData.requiredSkills.map((skill, index) => (
              <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} className="text-red-500 hover:text-red-700">×</button>
              </span>
            ))}
            {formData.requiredSkills.length === 0 && (
              <p className="text-xs text-gray-400 italic">No skills added yet. Add skills above.</p>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">Skills that users can select in their assessment</p>
        </div>
        
        {/* Interests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Interests / Categories</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={interestInput}
              onChange={(e) => setInterestInput(e.target.value)}
              placeholder="e.g., Web Development"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
            />
            <button
              type="button"
              onClick={addInterest}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Add Interest
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px]">
            {formData.interests.map((interest, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {interest}
                <button type="button" onClick={() => removeInterest(interest)} className="text-red-500 hover:text-red-700">×</button>
              </span>
            ))}
            {formData.interests.length === 0 && (
              <p className="text-xs text-gray-400 italic">No interests added yet. Add interests above.</p>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">Users can select these as their professional interests</p>
        </div>
        
        {/* Experience Levels */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Experience Levels *</label>
          <select
            multiple
            value={formData.experienceLevels}
            onChange={handleExperienceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
            size="3"
          >
            <option value="beginner">Beginner (0-1 years)</option>
            <option value="intermediate">Intermediate (2-4 years)</option>
            <option value="advanced">Advanced (5+ years)</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple levels</p>
        </div>
        
        {/* Salary & Growth */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Average Salary *</label>
            <input
              type="text"
              name="averageSalary"
              value={formData.averageSalary}
              onChange={handleChange}
              placeholder="$75,000 - $120,000"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Growth Rate *</label>
            <input
              type="text"
              name="growthRate"
              value={formData.growthRate}
              onChange={handleChange}
              placeholder="22%"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
            />
          </div>
        </div>
        
        {/* Common Roles */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Common Job Titles</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value)}
              placeholder="e.g., Frontend Developer"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())}
            />
            <button
              type="button"
              onClick={addRole}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Add Role
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px]">
            {formData.commonRoles.map((role, index) => (
              <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {role}
                <button type="button" onClick={() => removeRole(role)} className="text-red-500 hover:text-red-700">×</button>
              </span>
            ))}
            {formData.commonRoles.length === 0 && (
              <p className="text-xs text-gray-400 italic">No common roles added yet.</p>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1">Alternative job titles for this career (appear in goal jobs dropdown)</p>
        </div>
        
        {/* Info Box */}
        <div className="bg-blue-50 p-4 rounded-md">
          <h4 className="text-sm font-semibold text-blue-800 mb-2">How Match Percentage Works</h4>
          <p className="text-xs text-blue-600">
            The system calculates match percentage based on how many required skills the user has selected.
            Higher match percentage = better career fit recommendation.
          </p>
          <p className="text-xs text-blue-600 mt-2">
            <strong>Example:</strong> If a career has 10 required skills and user selects 7 of them, 
            match percentage = 70%
          </p>
        </div>
        
        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate('/admin/careers')}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : (isEdit ? 'Update Career' : 'Create Career')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CareerForm;