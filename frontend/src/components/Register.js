import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [department, setDepartment] = useState('');
  const [classInfo, setClassInfo] = useState('');
  const [registerNumber, setRegisterNumber] = useState('');
  const [clubName, setClubName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const data = {
        name,
        email,
        password,
        role,
        department,
        phoneNumber
      };

      if (role === 'student') {
        data.class = classInfo;
        data.registerNumber = registerNumber;
      } else if (role === 'coordinator') {
        data.clubName = clubName;
      }

      await axios.post('http://localhost:5000/api/users/register', data);
      window.location.href = '/login';
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>EduVents</h1>
          <h2>Create Account</h2>
          <p>Join our community and start creating amazing events</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          {error && (
            <div className="error-message">
              <span>{error}</span>
            </div>
          )}

          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="input-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                type="tel"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Role & Department</h3>
            
            <div className="input-group">
              <label htmlFor="role">Account Type</label>
              <select 
                id="role"
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                disabled={isLoading}
              >
                <option value="student">Student</option>
                <option value="coordinator">Event Coordinator</option>
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="department">Department</label>
              <input
                id="department"
                type="text"
                placeholder="Enter your department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {role === 'student' && (
            <div className="form-section">
              <h3>Student Information</h3>
              
              <div className="input-group">
                <label htmlFor="classInfo">Class/Year</label>
                <input
                  id="classInfo"
                  type="text"
                  placeholder="Enter your class or year"
                  value={classInfo}
                  onChange={(e) => setClassInfo(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="input-group">
                <label htmlFor="registerNumber">Register Number</label>
                <input
                  id="registerNumber"
                  type="text"
                  placeholder="Enter your register number"
                  value={registerNumber}
                  onChange={(e) => setRegisterNumber(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>
          )}
          
          {role === 'coordinator' && (
            <div className="form-section">
              <h3>Coordinator Information</h3>
              
              <div className="input-group">
                <label htmlFor="clubName">Club/Organization Name</label>
                <input
                  id="clubName"
                  type="text"
                  placeholder="Enter your club or organization name"
                  value={clubName}
                  onChange={(e) => setClubName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="register-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="divider">
            <span>or</span>
          </div>

          <button 
            type="button" 
            className="login-btn"
            onClick={() => window.location.href = '/login'}
            disabled={isLoading}
          >
            Sign In Instead
          </button>
        </form>

        <div className="register-footer">
          <p>Already have an account? <a href="/login">Sign in here</a></p>
        </div>
      </div>
    </div>
  );
};

export default Register;