import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { hashPassword } from '../utils';

function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mobile, setMobile] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (!name || !email || !password || !mobile || !agreed) {
            alert('Please fill all fields and agree to terms');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/users');
            const users = await response.json();
            const userExists = users.find(u => u.email === email);

            if (userExists) {
                alert('User with this email already exists');
                setLoading(false);
                return;
            }

            const hashedPassword = hashPassword(password);

            const newUser = {
                name,
                email,
                password: hashedPassword,
                mobile,
                joinDate: new Date().toISOString()
            };

            await fetch('http://localhost:3000/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newUser)
            });

            alert('Signup successful! 🎉 Please login.');
            navigate('/login');
        } catch (error) {
            console.error('Signup error:', error);
            alert('Signup failed. Please try again.');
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
                maxWidth: '500px',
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
                    <div style={{ fontSize: '48px', marginBottom: '15px' }}>✨</div>
                    <h2 style={{ fontWeight: '700', marginBottom: '10px', fontSize: '28px' }}>Join Our Community</h2>
                    <p style={{ opacity: 0.9, marginBottom: '0' }}>Start your learning journey today</p>
                </div>

                {/* Form */}
                <div style={{ padding: '40px' }}>
                    <form onSubmit={handleSubmit}>
                        {/* Name Field */}
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label" style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '10px' }}>
                                👤 Full Name
                            </label>
                            <input
                                type="text"
                                className="form-control form-control-lg"
                                id="name"
                                placeholder="Enter your full name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{
                                    borderRadius: '10px',
                                    border: '2px solid #e9ecef',
                                    padding: '12px 16px',
                                    transition: 'all 0.3s ease',
                                    fontSize: '15px'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#667eea';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e9ecef';
                                }}
                            />
                        </div>

                        {/* Email Field */}
                        <div className="mb-3">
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
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e9ecef';
                                }}
                            />
                        </div>

                        {/* Password Field */}
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label" style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '10px' }}>
                                🔑 Password
                            </label>
                            <input
                                type="password"
                                className="form-control form-control-lg"
                                id="password"
                                placeholder="Create a strong password"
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
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e9ecef';
                                }}
                            />
                        </div>

                        {/* Mobile Field */}
                        <div className="mb-3">
                            <label htmlFor="mobile" className="form-label" style={{ fontWeight: '600', color: '#2c3e50', marginBottom: '10px' }}>
                                📱 Mobile Number
                            </label>
                            <input
                                type="tel"
                                className="form-control form-control-lg"
                                id="mobile"
                                placeholder="Enter your mobile number"
                                required
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                style={{
                                    borderRadius: '10px',
                                    border: '2px solid #e9ecef',
                                    padding: '12px 16px',
                                    transition: 'all 0.3s ease',
                                    fontSize: '15px'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#667eea';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e9ecef';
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
                                    Creating Account...
                                </>
                            ) : (
                                '🚀 Create Account'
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
                        Already have an account?
                    </div>

                    {/* Login Link */}
                    <Link to="/login" className="btn btn-outline-primary btn-lg w-100" style={{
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
                        🔐 Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Signup;