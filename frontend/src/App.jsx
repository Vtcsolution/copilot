// frontend/src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import QuestionForm from './pages/QuestionForm';
import Results from './pages/Results';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Admin imports
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminLayout from './admin/components/AdminLayout';
import ProtectedAdminRoute from './admin/components/ProtectedRoute';
import CareersList from './admin/pages/CareersList';
import CareerForm from './admin/pages/CareerForm';
import UsersList from './admin/pages/UsersList';
import Settings from './admin/pages/Settings';

function App() {
  const [userProfile, setUserProfile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');
    
    console.log('App: Checking auth - token:', !!token, 'user:', !!user);
    
    if (token && user) {
      setIsAuthenticated(true);
      const savedProfile = localStorage.getItem('careerCopilotProfile');
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }
    } else {
      setIsAuthenticated(false);
    }
    setLoading(false);
  };

  const handleProfileUpdate = (updatedProfile) => {
    setUserProfile(updatedProfile);
    localStorage.setItem('careerCopilotProfile', JSON.stringify(updatedProfile));
  };

  const handleLogout = () => {
    console.log('App: Logging out');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('careerCopilotProfile');
    setIsAuthenticated(false);
    setUserProfile(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Routes>
        {/* Public Routes with Navbar */}
        <Route path="/" element={<><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Home /><Footer /></>} />
        <Route path="/about" element={<><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><About /><Footer /></>} />
        <Route path="/login" element={<><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Login /><Footer /></>} />
        <Route path="/register" element={<><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Register /><Footer /></>} />
        <Route path="/forgot-password" element={<><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><ForgotPassword /><Footer /></>} />
        <Route path="/reset-password/:token" element={<><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><ResetPassword /><Footer /></>} />
        
        {/* Protected User Routes */}
        <Route path="/questions" element={
          isAuthenticated ? <><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><QuestionForm setUserProfile={setUserProfile} /><Footer /></> 
          : <><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Login /><Footer /></>
        } />
        <Route path="/dashboard" element={
          isAuthenticated ? <><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Dashboard /><Footer /></>
          : <><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Login /><Footer /></>
        } />
        <Route path="/results" element={
          isAuthenticated ? <><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Results /><Footer /></>
          : <><Navbar onLogout={handleLogout} isAuthenticated={isAuthenticated} /><Login /><Footer /></>
        } />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="careers" element={<CareersList />} />
          <Route path="careers/new" element={<CareerForm />} />
          <Route path="careers/edit/:id" element={<CareerForm />} />
          <Route path="users" element={<UsersList />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;