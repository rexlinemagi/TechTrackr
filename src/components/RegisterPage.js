import React, { useState } from 'react';
import axios from 'axios';

function RegisterPage({ setIsLoggedIn, setAuthPage }) {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3001/api/auth/register', formData)
      .then(res => {
        alert(res.data.message);
        setAuthPage('login');
      })
      .catch(err => {
        alert(err.response.data.message);
      });
  };

  return (
    <div className="login-container">
      <div className="card login-card">
        <div className="login-header">
          <i className="fas fa-user-plus"></i>
          <h2>Create Account</h2>
          <p>Start your developer learning journey today</p>
        </div>
        
        <form onSubmit={handleSubmit} className="add-entry-form">
          <div>
            <label>Username</label>
            <input type="text" name="username" value={formData.username} onChange={handleChange} className="form-input" placeholder="Your username" required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="developer@example.com" required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-input" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary">
            Register
          </button>
        </form>

        <div className="auth-switch">
          <p>Already have an account? <button onClick={() => setAuthPage('login')}>Sign In</button></p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;