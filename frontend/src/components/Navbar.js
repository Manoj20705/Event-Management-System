import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isAuthenticated = !!localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  // Check if link is active
  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <span>EduVents</span>
          </Link>
        </div>

        <div className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link 
            to="/" 
            className={isActiveLink('/') ? 'active' : ''}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          
          {userRole === 'coordinator' ? (
            <Link 
              to="/creatorevents" 
              className={isActiveLink('/creatorevents') ? 'active' : ''}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Events
            </Link>
          ) : (
            <Link 
              to="/myevents" 
              className={isActiveLink('/myevents') ? 'active' : ''}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              My Events
            </Link>
          )}
          
          <Link 
            to="/profile" 
            className={isActiveLink('/profile') ? 'active' : ''}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Profile
          </Link>
        </div>

        <div className="navbar-actions">
          {isAuthenticated && (
            <button className="logout-btn" onClick={handleLogout}>
              <FiLogOut size={20} />
              <span>Logout</span>
            </button>
          )}
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
