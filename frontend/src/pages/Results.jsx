// frontend/src/pages/Results.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/authApi';

const Results = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }
    
    const savedProfile = JSON.parse(localStorage.getItem('careerCopilotProfile'));
    if (!savedProfile) {
      navigate('/questions');
      return;
    }
    
    setProfile(savedProfile);
    setLoading(false);
  }, [navigate]);

  const handleRetakeAssessment = () => {
    navigate('/questions');
  };

  const handleViewDashboard = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading your career insights...</p>
        </div>
      </div>
    );
  }

  if (!profile || !profile.selectedCareer) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <p className="text-yellow-600 mb-4">No career data found.</p>
            <button
              onClick={handleRetakeAssessment}
              className="px-4 py-2 bg-gray-900 text-white rounded-md"
            >
              Take Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  const career = profile.selectedCareer;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Career Insights</h1>
          <p className="text-gray-600">Based on your selected career path</p>
        </div>

        {/* Career Overview */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          <div className="bg-gray-900 text-white px-6 py-4">
            <h2 className="text-2xl font-bold">{career.title}</h2>
          </div>
          <div className="p-6">
            <p className="text-gray-700 mb-6">{career.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Average Salary</p>
                <p className="text-xl font-bold text-gray-900">{career.averageSalary}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500">Growth Rate</p>
                <p className="text-xl font-bold text-green-600">{career.growthRate}</p>
              </div>
            </div>

            {/* Required Skills */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {career.requiredSkills?.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Common Roles */}
            {career.commonRoles && career.commonRoles.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Common Job Titles</h3>
                <div className="flex flex-wrap gap-2">
                  {career.commonRoles.map((role, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Career Path Advice */}
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <h3 className="font-semibold text-blue-800 mb-2">Career Path Advice</h3>
              <p className="text-blue-700 text-sm">
                Based on your experience level ({profile.experienceLevel}), focus on building the required skills above. 
                Consider starting with entry-level positions and gradually taking on more responsibility.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handleRetakeAssessment}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
          >
            Explore Other Careers
          </button>
          <button
            onClick={handleViewDashboard}
            className="px-6 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;