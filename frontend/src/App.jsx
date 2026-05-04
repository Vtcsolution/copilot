// frontend/src/App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import QuestionForm from './pages/QuestionForm';
import Confirmation from './pages/Confirmation';
import EditForm from './pages/EditForm';

function App() {
  const [userProfile, setUserProfile] = useState(null);

  const handleProfileUpdate = (updatedProfile) => {
    setUserProfile(updatedProfile);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/questions" element={<QuestionForm setUserProfile={setUserProfile} />} />
          <Route path="/confirmation" element={<Confirmation userProfile={userProfile} />} />
          <Route 
            path="/edit" 
            element={
              <EditForm 
                profile={userProfile} 
                onUpdate={handleProfileUpdate}
              />
            } 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;