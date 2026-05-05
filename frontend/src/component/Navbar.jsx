// frontend/src/component/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ onLogout, isAuthenticated }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Get user name from localStorage
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const userData = JSON.parse(user);
        setUserName(userData.name || userData.email?.split('@')[0] || 'User');
      } catch (e) {
        setUserName('User');
      }
    }
  }, [isAuthenticated, location]);

const handleLogout = () => {
  if (onLogout) {
    onLogout();
  } else {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('careerCopilotProfile');
  }
  // Force page reload to update navbar
  window.location.href = '/';
};

  console.log('Navbar render - isAuthenticated:', isAuthenticated);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-semibold text-gray-900">
            Career Copilot
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`text-sm ${location.pathname === '/' ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}>
              Home
            </Link>
            <Link to="/about" className={`text-sm ${location.pathname === '/about' ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}>
              About
            </Link>
            
            {isAuthenticated && (
              <Link to="/dashboard" className={`text-sm ${location.pathname === '/dashboard' ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}>
                Dashboard
              </Link>
            )}
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Welcome, {userName}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-gray-900 text-white text-sm rounded-md hover:bg-gray-800 transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900 py-2">
              Home
            </Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900 py-2">
              About
            </Link>
            {isAuthenticated && (
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900 py-2">
                Dashboard
              </Link>
            )}
            {isAuthenticated ? (
              <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="block text-sm text-red-600 hover:text-red-800 py-2 w-full text-left">
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block text-sm text-gray-600 hover:text-gray-900 py-2">
                  Login
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2 bg-gray-900 text-white text-sm rounded-md text-center">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;