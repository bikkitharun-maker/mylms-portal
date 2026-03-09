import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Knowmore() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/courses/${id}`)
      .then(response => response.json())
      .then(data => {
        setCourse(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching course:', error);
        setLoading(false);
      });
  }, [id]);

  const handleEnroll = () => {
    const user = localStorage.getItem('user');

    if (!user) {
      alert('Please login to enroll in this course');
      navigate('/login');
      return;
    }

    try {
      const userData = JSON.parse(user);
      if (!userData.id) {
        alert('Invalid user session. Please login again.');
        navigate('/login');
        return;
      }
      navigate(`/start-course/${id}`, { state: { courseName: course.title, userId: userData.id } });
    } catch (error) {
      console.error('Error parsing user data:', error);
      alert('Session error. Please login again.');
      navigate('/login');
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <h2 className="text-danger">❌ Course not found</h2>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Section with Course Title */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '60px 0 40px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '300px',
          height: '300px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: '50%'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '200px',
          height: '200px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: '50%'
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: '1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
            <div style={{ fontSize: '40px' }}>📚</div>
            <div>
              <p style={{ marginBottom: '5px', fontSize: '13px', opacity: 0.9 }}>Explore & Master</p>
              <h1 style={{ margin: '0', fontSize: '2.5rem', fontWeight: '700' }}>
                {course.title}
              </h1>
            </div>
          </div>
          <p style={{ fontSize: '16px', opacity: 0.95, marginBottom: '0' }}>
            👨‍🏫 Instructor: <strong>{course.instructor}</strong> | ⏱️ Duration: <strong>{course.duration}</strong> | 💰 Price: <strong>{course.price}</strong>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="row g-4">
          {/* Left Column - Course Image & Stats */}
          <div className="col-lg-5">
            <div className="card shadow-xl border-0" style={{ borderRadius: '20px', overflow: 'hidden' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '320px', backgroundColor: '#e9ecef' }}>
                <img
                  src={`/Assets/${course.title.replace(/\./g, '')}.jpg`}
                  alt={course.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  padding: '10px 18px',
                  borderRadius: '30px',
                  fontWeight: '600',
                  color: '#667eea',
                  fontSize: '13px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}>
                  ⭐ Premium Course
                </div>
              </div>

              {/* Stats Cards */}
              <div style={{ backgroundColor: '#fff', padding: '25px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div style={{
                    backgroundColor: '#e7f3ff',
                    padding: '15px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    borderLeft: '4px solid #667eea'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>📹</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#667eea', marginBottom: '5px' }}>
                      {course.videos ? course.videos.length : '0'}
                    </div>
                    <small style={{ color: '#666', fontWeight: '500' }}>Video Lessons</small>
                  </div>

                  <div style={{
                    backgroundColor: '#e8f5e9',
                    padding: '15px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    borderLeft: '4px solid #27ae60'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>🎯</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#27ae60', marginBottom: '5px' }}>
                      {course.topics.length}
                    </div>
                    <small style={{ color: '#666', fontWeight: '500' }}>Topics</small>
                  </div>

                  <div style={{
                    backgroundColor: '#fff3e0',
                    padding: '15px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    borderLeft: '4px solid #ff9800'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>⏱️</div>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: '#ff9800', marginBottom: '5px' }}>
                      {course.totalDuration ? `${(course.totalDuration / 3600).toFixed(1)}h` : 'N/A'}
                    </div>
                    <small style={{ color: '#666', fontWeight: '500' }}>Total Duration</small>
                  </div>

                  <div style={{
                    backgroundColor: '#f3e5f5',
                    padding: '15px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    borderLeft: '4px solid #9c27b0'
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>🏆</div>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: '#9c27b0', marginBottom: '5px' }}>
                      Beginner
                    </div>
                    <small style={{ color: '#666', fontWeight: '500' }}>Difficulty</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Course Info & Enrollment */}
          <div className="col-lg-7">
            {/* Description Card */}
            <div className="card shadow-lg border-0 mb-4" style={{ borderRadius: '20px' }}>
              <div className="card-body" style={{ padding: '30px' }}>
                <h4 style={{ color: '#2c3e50', fontWeight: '700', marginBottom: '15px', fontSize: '20px' }}>
                  📖 About This Course
                </h4>
                <p style={{
                  color: '#555',
                  fontSize: '15px',
                  lineHeight: '1.8',
                  marginBottom: '0'
                }}>
                  {course.description || 'A comprehensive course designed to teach you the fundamental concepts and advanced techniques.'}
                </p>
              </div>
            </div>

            {/* What You'll Learn Card */}
            <div className="card shadow-lg border-0 mb-4" style={{ borderRadius: '20px' }}>
              <div style={{ backgroundColor: '#667eea', padding: '20px', color: 'white' }}>
                <h4 style={{ fontWeight: '700', margin: '0' }}>✨ What You'll Learn</h4>
              </div>
              <div className="card-body" style={{ padding: '25px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {course.topics.slice(0, 6).map((topic, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px',
                        backgroundColor: '#f8f9fa',
                        borderRadius: '8px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#e7f3ff';
                        e.currentTarget.style.transform = 'translateX(5px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      <span style={{ fontSize: '18px', color: '#667eea' }}>✓</span>
                      <span style={{ fontSize: '13px', color: '#2c3e50', fontWeight: '500' }}>
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
                {course.topics.length > 6 && (
                  <div style={{
                    marginTop: '15px',
                    padding: '12px',
                    backgroundColor: '#e7f3ff',
                    borderRadius: '8px',
                    color: '#667eea',
                    fontWeight: '500',
                    fontSize: '13px'
                  }}>
                    + {course.topics.length - 6} more topics included in the course
                  </div>
                )}
              </div>
            </div>

            {/* Enrollment Section */}
            <div className="card shadow-xl border-0" style={{
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              overflow: 'hidden'
            }}>
              <div className="card-body" style={{ padding: '30px', color: 'white' }}>
                <h5 style={{ fontWeight: '700', marginBottom: '15px', fontSize: '18px' }}>
                  🎓 Ready to Begin?
                </h5>
                <p style={{ marginBottom: '20px', fontSize: '14px', opacity: 0.95 }}>
                  Start learning immediately after enrollment. Access all videos, materials, and track your progress.
                </p>

                <button
                  onClick={handleEnroll}
                  style={{
                    width: '100%',
                    backgroundColor: '#fff',
                    color: '#667eea',
                    fontWeight: '700',
                    padding: '15px',
                    border: 'none',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.15)';
                  }}
                >
                  🚀 Enroll Now - {course.price}
                </button>

                <p style={{
                  marginTop: '15px',
                  fontSize: '12px',
                  textAlign: 'center',
                  opacity: 0.9
                }}>
                  ✅ No credit card required | 📱 Access on all devices | 💯 Lifetime access
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Curriculum Section */}
        <div style={{ marginTop: '60px' }}>
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: '#2c3e50', fontWeight: '700', fontSize: '24px' }}>
              📚 Complete Course Curriculum
            </h3>
            <p style={{ color: '#666', fontSize: '15px' }}>
              Learn {course.topics.length} comprehensive topics designed for mastery
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {course.topics.map((topic, index) => (
              <div
                key={index}
                className="card shadow-sm border-0"
                style={{
                  borderRadius: '15px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                }}
              >
                <div style={{
                  background: index % 3 === 0 ? '#e7f3ff' : index % 3 === 1 ? '#e8f5e9' : '#fff3e0',
                  padding: '20px',
                  borderBottom: '3px solid ' + (index % 3 === 0 ? '#667eea' : index % 3 === 1 ? '#27ae60' : '#ff9800')
                }}>
                  <div style={{
                    fontSize: '28px',
                    marginBottom: '10px'
                  }}>
                    {index % 4 === 0 ? '💡' : index % 4 === 1 ? '🎯' : index % 4 === 2 ? '🚀' : '⭐'}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: index % 3 === 0 ? '#667eea' : index % 3 === 1 ? '#27ae60' : '#ff9800',
                    marginBottom: '8px'
                  }}>
                    Lesson {index + 1}
                  </div>
                  <div style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#2c3e50'
                  }}>
                    {topic}
                  </div>
                </div>
                <div style={{ padding: '15px', backgroundColor: '#f8f9fa', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <small style={{ color: '#666', fontWeight: '500' }}>
                    📹 Video + 📝 Resources
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div style={{
          marginTop: '60px',
          padding: '40px',
          backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{ fontWeight: '700', marginBottom: '15px' }}>
            Join Thousands of Learners
          </h3>
          <p style={{ marginBottom: '25px', fontSize: '15px' }}>
            Start your learning journey today and transform your skills
          </p>
          <button
            onClick={handleEnroll}
            style={{
              backgroundColor: '#fff',
              color: '#667eea',
              fontWeight: '700',
              padding: '12px 40px',
              border: 'none',
              borderRadius: '10px',
              transition: 'all 0.3s ease',
              boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
              cursor: 'pointer',
              fontSize: '15px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.25)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.15)';
            }}
          >
            🚀 Enroll Complete Course Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Knowmore;

