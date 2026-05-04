// frontend/src/pages/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              AI-Powered Career Guidance
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover your ideal career path, identify skill gaps, and receive personalized recommendations powered by artificial intelligence.
            </p>
            <button
              onClick={() => navigate('/questions')}
              className="px-6 py-3 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition"
            >
              Start Assessment
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Capabilities</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive career analysis combining rule-based logic with advanced AI
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Career Matching</h3>
            <p className="text-gray-600 leading-relaxed">
              Advanced algorithms analyze your skills and interests to identify optimal career paths.
            </p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Skill Analysis</h3>
            <p className="text-gray-600 leading-relaxed">
              Identify gaps in your skillset and receive targeted learning recommendations.
            </p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Integration</h3>
            <p className="text-gray-600 leading-relaxed">
              Leverage OpenAI technology for personalized career advice and interview preparation.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Begin Your Career Assessment</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Complete our assessment to receive personalized career recommendations
          </p>
          <button
            onClick={() => navigate('/questions')}
            className="px-6 py-3 bg-white text-gray-900 rounded-md hover:bg-gray-100 transition"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;