// src/components/Navbar.js
// Navigation bar shown on all pages

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  // Check if user is logged in
  const isLoggedIn = !!localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      {/* App Title */}
      <h2>⚡ AntiGravity HR Analytics</h2>

      {/* Navigation Links */}
      <ul className="navbar-links">
        {isLoggedIn ? (
          <>
            <li><Link to="/">Employees</Link></li>
            <li><Link to="/add-employee">Add Employee</Link></li>
            <li><Link to="/ai-recommend">AI Recommend</Link></li>
            {userName && <li style={{ color: '#bdc3c7' }}>Hi, {userName}</li>}
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
