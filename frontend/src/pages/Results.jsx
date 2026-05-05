// frontend/src/pages/Results.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { careerAPI } from '../services/careerApi';
import { authAPI } from '../services/authApi';

const Results = () => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [allCareers, setAllCareers] = useState([]);

  useEffect(() => {
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }
    
    const profile = JSON.parse(localStorage.getItem('careerCopilotProfile'));
    if (!profile) {
      navigate('/questions');
      return;
    }
    
    setUserProfile(profile);
    fetchRecommendations(profile);
    fetchAllCareers();
  }, [navigate]);

  const fetchAllCareers = async () => {
    try {
      const response = await careerAPI.getAllCareers();
      console.log('All careers fetched:', response.data);
      if (response.data.success) {
        setAllCareers(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching all careers:', error);
    }
  };

  const fetchRecommendations = async (profile) => {
    setLoading(true);
    setError('');
    try {
      console.log('Sending recommendations request with:', {
        skills: profile.skills,
        experienceLevel: profile.experienceLevel,
        goalJob: profile.goalJob
      });
      
      const response = await careerAPI.getRecommendations({
        skills: profile.skills,
        experienceLevel: profile.experienceLevel,
        goalJob: profile.goalJob
      });
      
      console.log('Recommendations response:', response.data);
      
      if (response.data.success) {
        setRecommendations(response.data.recommendations);
        if (response.data.recommendations.length > 0) {
          setSelectedCareer(response.data.recommendations[0]);
        }
      } else {
        setError(response.data.message || 'No recommendations found');
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      console.error('Error details:', error.response?.data);
      setError(error.response?.data?.message || 'Failed to get career recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
          <p className="mt-4 text-gray-600">Analyzing your skills...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleRetakeAssessment}
                className="px-4 py-2 bg-gray-900 text-white rounded-md"
              >
                Retake Assessment
              </button>
              <button
                onClick={() => fetchRecommendations(userProfile)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <p className="text-yellow-600 mb-4">No career matches found based on your skills.</p>
            <button
              onClick={handleRetakeAssessment}
              className="px-4 py-2 bg-gray-900 text-white rounded-md"
            >
              Update Your Skills
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Career Recommendations</h1>
          <p className="text-gray-600">Based on your skills and experience</p>
        </div>

        {/* User Profile Summary */}
        {userProfile && (
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Skills:</span>
                <span className="ml-2 font-medium">{userProfile.skills}</span>
              </div>
              <div>
                <span className="text-gray-500">Interests:</span>
                <span className="ml-2 font-medium">{userProfile.interests}</span>
              </div>
              <div>
                <span className="text-gray-500">Target:</span>
                <span className="ml-2 font-medium">{userProfile.goalJob}</span>
              </div>
              <div>
                <span className="text-gray-500">Experience:</span>
                <span className="ml-2 font-medium capitalize">{userProfile.experienceLevel}</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Career List */}
          <div className="lg:col-span-1 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Matches</h2>
            {recommendations.map((career, index) => (
              <div
                key={career.id || index}
                onClick={() => setSelectedCareer(career)}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  selectedCareer?.id === career.id
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'bg-white border border-gray-200 hover:shadow-md hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className={`font-semibold ${selectedCareer?.id === career.id ? 'text-white' : 'text-gray-900'}`}>
                      {index + 1}. {career.title}
                    </h3>
                    <p className={`text-sm mt-1 ${selectedCareer?.id === career.id ? 'text-gray-300' : 'text-gray-500'}`}>
                      Match Score
                    </p>
                  </div>
                  <div className={`text-2xl font-bold ${selectedCareer?.id === career.id ? 'text-white' : 'text-gray-400'}`}>
                    {career.matchPercentage}%
                  </div>
                </div>
                {/* Progress bar */}
                <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      career.matchPercentage >= 70 ? 'bg-green-500' : 
                      career.matchPercentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${career.matchPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          {/* Career Details */}
          <div className="lg:col-span-2">
            {selectedCareer ? (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedCareer.title}</h2>
                  <p className="text-gray-600 mb-4">{selectedCareer.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500">Average Salary</p>
                      <p className="font-semibold text-gray-900">{selectedCareer.averageSalary}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-500">Growth Rate</p>
                      <p className="font-semibold text-gray-900">{selectedCareer.growthRate}</p>
                    </div>
                  </div>
                  
                  {/* Matched Skills */}
                  {selectedCareer.matchedSkills && selectedCareer.matchedSkills.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-green-600">✓</span> Skills You Have
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareer.matchedSkills.map((skill, i) => (
                          <span key={i} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Missing Skills (Skill Gap) */}
                  {selectedCareer.missingSkills && selectedCareer.missingSkills.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-orange-600">⚠</span> Skills to Develop
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareer.missingSkills.map((skill, i) => (
                          <span key={i} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        Focus on developing these skills to increase your match percentage.
                      </p>
                    </div>
                  )}
                  
                  {/* Required Skills */}
                  {selectedCareer.requiredSkills && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-3">All Required Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareer.requiredSkills.map((skill, i) => {
                          const hasSkill = selectedCareer.matchedSkills?.includes(skill);
                          return (
                            <span 
                              key={i} 
                              className={`px-3 py-1 rounded-full text-sm ${
                                hasSkill 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-gray-100 text-gray-500'
                              }`}
                            >
                              {skill} {hasSkill && '✓'}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  
                  {/* Common Roles */}
                  {selectedCareer.commonRoles && selectedCareer.commonRoles.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Common Job Titles</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareer.commonRoles.map((role, i) => (
                          <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <p className="text-gray-500">Select a career to view details</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={handleRetakeAssessment}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
          >
            Retake Assessment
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