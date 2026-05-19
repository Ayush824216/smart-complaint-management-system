import React from 'react';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';

import ComplaintForm from './pages/ComplaintForm';
import ComplaintList from './pages/ComplaintList';
import ComplaintAnalysis from './pages/ComplaintAnalysis';

import './App.css';

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <h2>Smart Complaint Management System</h2>

          <div>
            <Link to="/signup">Signup</Link>

            <Link to="/login">Login</Link>

            <Link to="/add-complaint">
              Add Complaint
            </Link>

            <Link to="/complaints">
              Complaints
            </Link>

            <Link to="/ai-analysis">
              AI Analysis
            </Link>
          </div>
        </nav>

        <Routes>
          <Route
            path="/"
            element={<Login />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/add-complaint"
            element={<ComplaintForm />}
          />

          <Route
            path="/complaints"
            element={<ComplaintList />}
          />

          <Route
            path="/ai-analysis"
            element={<ComplaintAnalysis />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;