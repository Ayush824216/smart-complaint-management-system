import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/login',
        formData
      );

      localStorage.setItem(
        'token',
        response.data.token
      );

      setMessage('Login Successful');

      navigate('/complaints');

    } catch (error) {
      setMessage('Invalid Email or Password');
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2>Login</h2>

        {message && <p>{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p>
          Don't have an account?{' '}
          <Link to="/signup">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;