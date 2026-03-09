import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { hashPassword } from '../utils';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password || !agreed) {
      alert('Please fill all fields and agree to terms');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/users');
      const users = await response.json();

      const user = users.find(u => u.email === email);

      if (user) {
        const hashedEnteredPassword = hashPassword(password);
        if (user.password === hashedEnteredPassword) {
          const { password, ...userWithoutPassword } = user;
          localStorage.setItem('user', JSON.stringify(userWithoutPassword));
          alert('Login successful! 🎉');
          navigate('/profile');
        } else {
          alert('Invalid email or password');
        }
      } else {
        alert('Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'fixed',
        top: '-50px',
        right: '-50px',
        width: '300px',
        height: '300px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '50%',
        zIndex: '0'
      }}></div>
      <div style={{
        position: 'fixed',
        bottom: '-30px',
        left: '-30px',
        width: '200px',
        height: '200px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '50%',
        zIndex: '0'
      }}></div>

      <div className="card shadow-xl" style={{
        width: '100%',
        maxWidth: '450px',
        borderRadius: '20px',
        border: 'none',
        overflow: 'hidden',
        zIndex: '1'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '40px 30px 30px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔐</div>
          <h2 style={{ fontWeight: '700', marginBottom: '10px', fontSize: '28px' }}>Welcome Back</h2>
          <p style={{ opacity: 0.9, marginBottom: '0' }}>Sign in to continue your learning journey</p>
        </div>

        {/* Form */}
        <div style={{ padding: '40px' }}>
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="mb-4">
              <label htmlFor="email" className="form-label" style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '10px' }}>
                📧 Email Address
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                id="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  borderRadius: '10px',
                  border: '2px solid #e9ecef',
                  padding: '12px 16px',
                  transition: 'all 0.3s ease',
                  fontSize: '15px'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 0 rgba(102, 126, 234, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e9ecef';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <label htmlFor="password" className="form-label" style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '10px' }}>
                🔑 Password
              </label>
              <input
                type="password"
                className="form-control form-control-lg"
                id="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  borderRadius: '10px',
                  border: '2px solid #e9ecef',
                  padding: '12px 16px',
                  transition: 'all 0.3s ease',
                  fontSize: '15px'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 0 rgba(102, 126, 234, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e9ecef';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {/* Terms Checkbox */}
            <div className="mb-4 form-check" style={{
              padding: '15px',
              backgroundColor: '#f8f9fa',
              borderRadius: '10px'
            }}>
              <input
                type="checkbox"
                className="form-check-input"
                id="terms"
                required
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{
                  width: '20px',
                  height: '20px',
                  accentColor: '#667eea',
                  cursor: 'pointer',
                  marginTop: '5px'
                }}
              />
              <label className="form-check-label" htmlFor="terms" style={{
                marginLeft: '10px',
                color: '#2c3e50',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                I agree to terms & conditions
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-lg w-100"
              disabled={loading}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: '700',
                padding: '14px',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.5)';
                  e.target.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.3)';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Loading...
                </>
              ) : (
                '🚀 Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div style={{
            textAlign: 'center',
            margin: '25px 0',
            color: '#999',
            fontWeight: '500'
          }}>
            Don't have an account?
          </div>

          {/* Signup Link */}
          <Link to="/signup" className="btn btn-outline-primary btn-lg w-100" style={{
            fontWeight: '600',
            padding: '12px',
            borderRadius: '10px',
            borderWidth: '2px',
            borderColor: '#667eea',
            color: '#667eea',
            textDecoration: 'none',
            transition: 'all 0.3s ease'
          }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#f8f9ff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            📝 Create Account
          </Link>
          {/* Demo Credentials

          <div style={{
            marginTop: '25px',
            padding: '15px',
            backgroundColor: '#e7f3ff',
            borderRadius: '10px',
            fontSize: '12px',
            color: '#667eea'
          }}>
            <strong>Demo Credentials:</strong>
            <div>Email: user@example.com</div>
            <div>Password: password123</div>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default Login;