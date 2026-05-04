// frontend/src/pages/Landing.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-purple-500 to-purple-700">
      <div className="text-center max-w-6xl bg-white rounded-3xl p-12 shadow-2xl">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          🚀 AI Career Copilot
        </h1>
        
        <p className="text-xl text-gray-600 mb-12">
          Your intelligent career guide powered by AI
        </p>
        
        <div className="flex gap-8 justify-center mb-12 flex-wrap">
          <div className="flex-1 min-w-[200px] p-6 bg-gray-50 rounded-2xl hover:transform hover:-translate-y-1 transition-all cursor-pointer">
            <span className="text-5xl block mb-4">🎯</span>
            <h3 className="font-semibold text-gray-800 mb-2">Smart Career Matching</h3>
            <p className="text-gray-600 text-sm">Get personalized career recommendations based on your skills</p>
          </div>
          
          <div className="flex-1 min-w-[200px] p-6 bg-gray-50 rounded-2xl hover:transform hover:-translate-y-1 transition-all cursor-pointer">
            <span className="text-5xl block mb-4">📊</span>
            <h3 className="font-semibold text-gray-800 mb-2">Skill Gap Analysis</h3>
            <p className="text-gray-600 text-sm">Identify what skills you need to develop</p>
          </div>
          
          <div className="flex-1 min-w-[200px] p-6 bg-gray-50 rounded-2xl hover:transform hover:-translate-y-1 transition-all cursor-pointer">
            <span className="text-5xl block mb-4">🤖</span>
            <h3 className="font-semibold text-gray-800 mb-2">AI-Powered Tips</h3>
            <p className="text-gray-600 text-sm">Get CV, interview, and career advice from ChatGPT</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/questions')}
          className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-8 py-3 rounded-full text-lg font-semibold hover:transform hover:scale-105 transition-all shadow-lg"
        >
          Get Started →
        </button>
      </div>
    </div>
  );
};

export default Landing;