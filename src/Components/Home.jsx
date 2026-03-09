import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../App.css';
import { getCourses } from "../services/api";
import { useState, useEffect } from "react";
import { Link } from 'react-router-dom';

function Home() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses().then((res) => {
      setCourses(res.data);
      setLoading(false);
    });
  }, []);

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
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
    <div style={{ backgroundColor: '#f8f9fa' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '80px 0',
        textAlign: 'center',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background Elements */}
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

        {/* Hero Content */}
        <div className="container" style={{ position: 'relative', zIndex: '1' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '700', marginBottom: '20px', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
            🚀 Learn. Grow. Succeed.
          </h1>
          <p style={{ fontSize: '1.3rem', marginBottom: '30px', fontWeight: '300', maxWidth: '600px', margin: '0 auto 30px' }}>
            Master in-demand skills with expert-led courses and hands-on projects
          </p>

          {/* Search Section in Hero */}
          <div style={{ maxWidth: '600px', margin: '40px auto 0' }}>
            <div className="input-group input-group-lg" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.2)', borderRadius: '10px', overflow: 'hidden' }}>
              <span className="input-group-text" style={{ backgroundColor: '#fff', border: 'none', color: '#667eea', fontSize: '20px' }}>
                🔍
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search courses, instructors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: 'none', fontSize: '15px', padding: '15px' }}
              />
            </div>
          </div>

          <Link to="/courses" className="btn btn-light btn-lg mt-4" style={{ fontWeight: '600', padding: '12px 35px', borderRadius: '8px' }}>
            View All Courses →
          </Link>
        </div>
      </div>

      {/* Featured Courses Section */}
      <div style={{ padding: '60px 0', backgroundColor: '#f8f9fa' }}>
        <div className="container-xxl">
          {/* Section Title */}
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ color: '#2c3e50', fontWeight: '700', fontSize: '2.2rem', marginBottom: '10px' }}>
              📚 Featured Courses
            </h2>
            <p style={{ color: '#666', fontSize: '16px' }}>
              Start your learning journey with our most popular courses
            </p>
          </div>

          {/* Courses Grid */}
          <div className="row g-4">
            {filtered.length > 0 ? (
              filtered.slice(0, 6).map((course) => (
                <div className="col-lg-4 col-md-6 col-sm-12" key={course.id}>
                  <div
                    className="card h-100 shadow-sm border-0"
                    style={{
                      borderRadius: '15px',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-10px)';
                      e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                    }}
                  >
                    {/* Course Image */}
                    <div style={{ position: 'relative', overflow: 'hidden', height: '200px', backgroundColor: '#e9ecef' }}>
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
                      {/* Badge */}
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: '#667eea',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        Popular
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="card-body" style={{ backgroundColor: '#fff', padding: '20px' }}>
                      <h5 className="card-title" style={{ color: '#2c3e50', fontWeight: '600', marginBottom: '10px', fontSize: '17px' }}>
                        {course.title}
                      </h5>

                      <p style={{ color: '#666', fontSize: '13px', marginBottom: '12px' }}>
                        👨‍🏫 <strong style={{ color: '#667eea' }}>{course.instructor}</strong>
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '12px' }}>
                        <span style={{ backgroundColor: '#f0f7ff', padding: '6px 10px', borderRadius: '5px', color: '#667eea', fontWeight: '500' }}>
                          ⏱️ {course.duration}
                        </span>
                        <span style={{ backgroundColor: '#e8f5e9', padding: '6px 10px', borderRadius: '5px', color: '#27ae60', fontWeight: '600' }}>
                          💰 {course.price}
                        </span>
                      </div>

                      <Link to={`/knowmore/${course.id}`} className="btn w-100" style={{
                        backgroundColor: '#667eea',
                        color: 'white',
                        fontWeight: '600',
                        borderRadius: '8px',
                        border: 'none',
                        padding: '10px',
                        transition: 'all 0.3s ease',
                        textDecoration: 'none',
                        fontSize: '14px'
                      }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#764ba2';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = '#667eea';
                        }}
                      >
                        Explore →
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12">
                <div className="alert alert-info text-center" style={{ padding: '40px', borderRadius: '15px' }}>
                  <h4>No courses found</h4>
                  <p className="mb-0">Try adjusting your search</p>
                </div>
              </div>
            )}
          </div>

          {/* View All Button */}
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link to="/courses" className="btn btn-lg" style={{
              backgroundColor: '#667eea',
              color: 'white',
              fontWeight: '600',
              padding: '15px 40px',
              borderRadius: '10px',
              border: 'none',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#764ba2';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#667eea';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              View All Courses (15+) →
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ padding: '60px 0', backgroundColor: '#fff' }}>
        <div className="container-xxl">
          <div className="row g-4">
            <div className="col-md-3 col-sm-6 mb-3">
              <div className="card shadow-sm border-0" style={{ borderRadius: '15px', textAlign: 'center', backgroundColor: '#e7f3ff' }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>📚</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#667eea' }}>
                    {courses.length}+
                  </div>
                  <small style={{ color: '#666', fontSize: '15px', fontWeight: '500' }}>Courses Available</small>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-3">
              <div className="card shadow-sm border-0" style={{ borderRadius: '15px', textAlign: 'center', backgroundColor: '#e8f5e9' }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>👨‍🏫</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#27ae60' }}>
                    {new Set(courses.map(c => c.instructor)).size}+
                  </div>
                  <small style={{ color: '#666', fontSize: '15px', fontWeight: '500' }}>Expert Instructors</small>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-3">
              <div className="card shadow-sm border-0" style={{ borderRadius: '15px', textAlign: 'center', backgroundColor: '#fff3e0' }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>📹</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#ff9800' }}>
                    {courses.reduce((sum, c) => sum + (c.videos ? c.videos.length : 0), 0)}+
                  </div>
                  <small style={{ color: '#666', fontSize: '15px', fontWeight: '500' }}>Video Lessons</small>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-3">
              <div className="card shadow-sm border-0" style={{ borderRadius: '15px', textAlign: 'center', backgroundColor: '#f3e5f5' }}>
                <div className="card-body" style={{ padding: '30px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎯</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#9c27b0' }}>
                    {courses.reduce((sum, c) => sum + c.topics.length, 0)}+
                  </div>
                  <small style={{ color: '#666', fontSize: '15px', fontWeight: '500' }}>Learning Topics</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '60px 0',
        textAlign: 'center',
        marginTop: '40px'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '15px' }}>
            Ready to Start Learning?
          </h2>
          <p style={{ fontSize: '16px', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
            Join thousands of students and transform your career with our comprehensive courses
          </p>
          <Link to="/courses" className="btn btn-light btn-lg" style={{
            fontWeight: '600',
            padding: '12px 35px',
            borderRadius: '8px',
            textDecoration: 'none'
          }}>
            Explore Courses Now →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;