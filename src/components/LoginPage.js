import React, { useState } from 'react';
import axios from 'axios';

function LoginPage({ handleLoginSuccess, setAuthPage }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3001/api/auth/login', { username, password })
      .then(res => {
        alert(res.data.message);
        handleLoginSuccess(res.data.username);
      })
      .catch(err => {
        alert(err.response.data.message);
      });
  };

  return (
    <div className="login-container">
      <div className="card login-card">
        <div className="login-header">
          <i className="fas fa-key"></i>
          <h2>Welcome Back</h2>
          <p>Unlock your learning journey</p>
        </div>
        
        <form onSubmit={handleSubmit} className="add-entry-form">
           <div>
            {/* Input is now for username */}
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="form-input" 
              placeholder="Your username" 
              required 
            />
          </div>
          <div>
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="form-input" 
              placeholder="••••••••" 
              required 
            />
          </div>
          <button type="submit" className="btn-primary">
            Sign In
          </button>
        </form>

        <div className="auth-switch">
          <p>Don't have an account? <button onClick={() => setAuthPage('register')}>Register</button></p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;