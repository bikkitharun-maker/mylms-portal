import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
import { Link } from 'react-router-dom';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  useEffect(() => {
    fetch("http://localhost:3000/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching courses:', error);
        setLoading(false);
      });
  }, []);

  const filteredCourses = courses.filter(course =>
    (course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (selectedDifficulty === 'All' || course.difficulty === selectedDifficulty)
  );

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Section */}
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
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '10px' }}>
            📚 Explore Our Courses
          </h1>
          <p style={{ fontSize: '16px', marginBottom: '0', opacity: 0.95 }}>
            Choose from {courses.length}+ expertly crafted courses designed to boost your skills
          </p>
        </div>
      </div>

      <div className="container-xxl" style={{ paddingTop: '50px', paddingBottom: '60px' }}>
        {/* Search & Filter Section */}
        <div style={{ marginBottom: '50px' }}>
          <div className="row g-3 mb-4">
            <div className="col-lg-8">
              <div className="input-group input-group-lg" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.15)', borderRadius: '12px', overflow: 'hidden' }}>
                <span className="input-group-text" style={{ backgroundColor: '#667eea', border: 'none', color: 'white', fontSize: '20px' }}>
                  🔍
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search courses by name or instructor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ border: 'none', fontSize: '15px', padding: '15px' }}
                />
              </div>
            </div>

            <div className="col-lg-4">
              <select
                className="form-select form-select-lg"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                style={{
                  borderRadius: '12px',
                  border: '2px solid #667eea',
                  padding: '10px 15px',
                  fontSize: '15px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
                }}
              >
                <option value="All">🎯 All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Active Filters Display */}
          <div>
            <small style={{ color: '#666', fontWeight: '500' }}>
              📊 Showing {filteredCourses.length} of {courses.length} courses
            </small>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="row g-4 mb-5">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div className="col-lg-4 col-md-6 col-sm-12" key={course.id}>
                <div
                  className="card h-100 shadow-sm border-0"
                  style={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-12px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  {/* Course Image */}
                  <div style={{ position: 'relative', overflow: 'hidden', height: '220px', backgroundColor: '#e9ecef' }}>
                    <img
                      src={`/Assets/${course.title.replace(/\./g, '')}.jpg`}
                      alt={course.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    />

                    {/* Badges Overlay */}
                    <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <div style={{
                        backgroundColor: '#667eea',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}>
                        📹 {course.videos ? course.videos.length : '0'} Videos
                      </div>
                    </div>

                    {/* Top Left Badge */}
                    <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                      <span style={{
                        backgroundColor: '#ff6b6b',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}>
                        ⭐ Popular
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="card-body" style={{ backgroundColor: '#fff', padding: '24px' }}>
                    <h5 className="card-title" style={{
                      color: '#2c3e50',
                      fontWeight: '700',
                      marginBottom: '12px',
                      fontSize: '18px',
                      lineHeight: '1.3'
                    }}>
                      {course.title}
                    </h5>

                    {/* Instructor */}
                    <p style={{
                      color: '#667eea',
                      fontSize: '13px',
                      marginBottom: '12px',
                      fontWeight: '600'
                    }}>
                      👨‍🏫 {course.instructor}
                    </p>

                    {/* Quick Stats */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px',
                      marginBottom: '15px',
                      paddingBottom: '15px',
                      borderBottom: '2px solid #f0f0f0'
                    }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '16px', color: '#667eea', fontWeight: '700' }}>
                          {course.topics.length}
                        </div>
                        <small style={{ color: '#999', fontSize: '11px', fontWeight: '500' }}>Topics</small>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '16px', color: '#27ae60', fontWeight: '700' }}>
                          {course.totalDuration ? Math.round(course.totalDuration / 3600) : '0'}h
                        </div>
                        <small style={{ color: '#999', fontSize: '11px', fontWeight: '500' }}>Duration</small>
                      </div>
                    </div>

                    {/* Price and Duration */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '13px' }}>
                      <span style={{
                        backgroundColor: '#f0f7ff',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        color: '#667eea',
                        fontWeight: '600'
                      }}>
                        ⏱️ {course.duration}
                      </span>
                      <span style={{
                        backgroundColor: '#e8f5e9',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        color: '#27ae60',
                        fontWeight: '700'
                      }}>
                        💰 {course.price}
                      </span>
                    </div>

                    {/* Explore Button */}
                    <Link to={`/knowmore/${course.id}`} className="btn w-100" style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      fontWeight: '700',
                      borderRadius: '10px',
                      border: 'none',
                      padding: '12px',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      fontSize: '14px',
                      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                    }}
                      onMouseEnter={(e) => {
                        e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    >
                      Explore Course →
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-info text-center" style={{
                padding: '60px',
                borderRadius: '20px',
                backgroundColor: '#e7f3ff',
                border: 'none'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔍</div>
                <h4 style={{ color: '#667eea', fontWeight: '700' }}>No courses found</h4>
                <p style={{ color: '#666', marginBottom: '0' }}>Try adjusting your search or filters to find the course you're looking for</p>
              </div>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div style={{
          marginTop: '80px',
          paddingTop: '40px',
          borderTop: '2px solid #e9ecef'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h3 style={{ color: '#2c3e50', fontWeight: '700', fontSize: '24px', marginBottom: '10px' }}>
              📊 Learning Platform Statistics
            </h3>
            <p style={{ color: '#666', fontSize: '15px' }}>Join thousands of learners advancing their skills</p>
          </div>

          <div className="row g-4">
            <div className="col-md-3 col-sm-6">
              <div className="card shadow-sm border-0" style={{
                borderRadius: '15px',
                textAlign: 'center',
                backgroundColor: '#e7f3ff',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 15px 30px rgba(102, 126, 234, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '12px' }}>📚</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#667eea', marginBottom: '5px' }}>
                    {courses.length}+
                  </div>
                  <small style={{ color: '#666', fontWeight: '600' }}>Total Courses</small>
                </div>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="card shadow-sm border-0" style={{
                borderRadius: '15px',
                textAlign: 'center',
                backgroundColor: '#e8f5e9',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 15px 30px rgba(39, 174, 96, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '12px' }}>👨‍🏫</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#27ae60', marginBottom: '5px' }}>
                    {new Set(courses.map(c => c.instructor)).size}+
                  </div>
                  <small style={{ color: '#666', fontWeight: '600' }}>Expert Instructors</small>
                </div>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="card shadow-sm border-0" style={{
                borderRadius: '15px',
                textAlign: 'center',
                backgroundColor: '#fff3e0',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 15px 30px rgba(255, 152, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '12px' }}>📹</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#ff9800', marginBottom: '5px' }}>
                    {courses.reduce((sum, c) => sum + (c.videos ? c.videos.length : 0), 0)}+
                  </div>
                  <small style={{ color: '#666', fontWeight: '600' }}>Video Lessons</small>
                </div>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="card shadow-sm border-0" style={{
                borderRadius: '15px',
                textAlign: 'center',
                backgroundColor: '#f3e5f5',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 15px 30px rgba(156, 39, 176, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '12px' }}>🎯</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#9c27b0', marginBottom: '5px' }}>
                    {courses.reduce((sum, c) => sum + c.topics.length, 0)}+
                  </div>
                  <small style={{ color: '#666', fontWeight: '600' }}>Topics Covered</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Courses;
