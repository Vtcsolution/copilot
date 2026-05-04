// frontend/src/pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About This Project</h1>
          <p className="text-xl text-gray-600">AI-Powered Career Guidance System</p>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Project Overview</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Career Copilot is an innovative web application designed to help individuals navigate 
            their career paths effectively. By combining rule-based recommendations with advanced 
            AI capabilities, the platform provides personalized career guidance tailored to each 
            user's unique skills, interests, and professional goals.
          </p>
          <p className="text-gray-600 leading-relaxed">
            This project demonstrates the integration of modern web technologies with artificial 
            intelligence to solve real-world career development challenges.
          </p>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Process</h2>
          <div className="space-y-6">
            <div>
              <div className="flex items-center mb-2">
                <span className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">1</span>
                <h3 className="text-lg font-medium text-gray-900">Profile Creation</h3>
              </div>
              <p className="text-gray-600 ml-11">Users provide information about their skills, interests, career goals, and experience level.</p>
            </div>
            
            <div>
              <div className="flex items-center mb-2">
                <span className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">2</span>
                <h3 className="text-lg font-medium text-gray-900">Analysis Engine</h3>
              </div>
              <p className="text-gray-600 ml-11">The system processes user data using rule-based algorithms and AI models.</p>
            </div>
            
            <div>
              <div className="flex items-center mb-2">
                <span className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">3</span>
                <h3 className="text-lg font-medium text-gray-900">Recommendations</h3>
              </div>
              <p className="text-gray-600 ml-11">Users receive personalized career matches, skill gap analysis, and AI-generated advice.</p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <div className="font-medium text-gray-900">React</div>
              <div className="text-sm text-gray-600 mt-1">Frontend</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <div className="font-medium text-gray-900">Node.js</div>
              <div className="text-sm text-gray-600 mt-1">Backend</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <div className="font-medium text-gray-900">Express</div>
              <div className="text-sm text-gray-600 mt-1">API Framework</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <div className="font-medium text-gray-900">MongoDB</div>
              <div className="text-sm text-gray-600 mt-1">Database</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <div className="font-medium text-gray-900">Tailwind CSS</div>
              <div className="text-sm text-gray-600 mt-1">Styling</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 text-center">
              <div className="font-medium text-gray-900">OpenAI API</div>
              <div className="text-sm text-gray-600 mt-1">AI Integration</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;