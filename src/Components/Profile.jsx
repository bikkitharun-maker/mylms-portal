import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Profile() {
    const [user, setUser] = useState(null);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [courses, setCourses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    useEffect(() => {
        // Fetch all courses
        fetch('http://localhost:3000/courses')
            .then(response => response.json())
            .then(data => setCourses(data))
            .catch(error => console.error('Error fetching courses:', error));
    }, []);

    useEffect(() => {
        if (courses.length > 0 && user) {
            // Get enrolled courses by checking if current user has progress data for each course
            const enrolled = courses.filter(course => {
                // Use user-specific progress key
                const progressData = localStorage.getItem(`course_progress_${user.id}_${course.id}`);
                return progressData !== null;
            }).map(course => {
                // Load user-specific progress data
                const progressData = JSON.parse(localStorage.getItem(`course_progress_${user.id}_${course.id}`));
                return {
                    ...course,
                    ...progressData
                };
            });
            setEnrolledCourses(enrolled);
        }
    }, [courses, user]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        alert('Logged out successfully');
        navigate('/');
    };

    const calculateProgress = (course) => {
        if (!course.totalDuration || course.totalDuration === 0) return 0;
        const totalWatchTime = course.totalWatchTime || 0;
        const progressPercent = Math.min((totalWatchTime / course.totalDuration) * 100, 100);
        return Math.round(progressPercent);
    };

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        if (hours > 0) {
            return `${hours}h ${minutes}m ${secs}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${secs}s`;
        } else {
            return `${secs}s`;
        }
    };

    const continueCourse = (courseId) => {
        navigate(`/start-course/${courseId}`);
    };

    return (
        <div style={{ padding: '50px', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            {user ? (
                <div>
                    {/* User Profile Section */}
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                        <h1>User Profile</h1>
                        <div className='card' style={{ marginTop: '30px', marginBottom: '40px' }}>
                            <div className='card-body'>
                                <h5 className='card-title'>Welcome, {user.name}</h5>
                                <p className='card-text'><strong>Name:</strong> {user.name}</p>
                                <p className='card-text'><strong>Email:</strong> {user.email}</p>
                                <p className='card-text'><strong>Mobile:</strong> {user.mobile}</p>
                                <p className='card-text'><strong>Member Since:</strong> {new Date(user.joinDate).toLocaleDateString()}</p>
                                <button className='btn btn-danger' onClick={handleLogout}>
                                    Logout
                                </button>
                            </div>
                        </div>

                        {/* Enrolled Courses Section */}
                        <h2 style={{ marginTop: '50px', marginBottom: '30px' }}>My Enrolled Courses</h2>

                        {enrolledCourses.length > 0 ? (
                            <div className='row'>
                                {enrolledCourses.map((course) => (
                                    <div key={course.id} className='col-md-6 mb-4'>
                                        <div className='card'>
                                            <div className='card-body'>
                                                <h5 className='card-title'>{course.title}</h5>
                                                <p className='card-text'>
                                                    <strong>Instructor:</strong> {course.instructor}
                                                </p>
                                                <p className='card-text'>
                                                    <strong>Duration:</strong> {course.duration}
                                                </p>

                                                {/* Progress Bar based on Watch Time */}
                                                <div style={{ marginTop: '20px', marginBottom: '15px' }}>
                                                    <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                                                        <strong>Course Progress</strong>
                                                        <span>{calculateProgress(course)}%</span>
                                                    </div>
                                                    <div className="progress" style={{ height: '25px' }}>
                                                        <div
                                                            className="progress-bar bg-success"
                                                            role="progressbar"
                                                            style={{ width: `${calculateProgress(course)}%` }}
                                                            aria-valuenow={calculateProgress(course)}
                                                            aria-valuemin="0"
                                                            aria-valuemax="100"
                                                        >
                                                            {calculateProgress(course)}%
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Watch Time and Course Duration Info */}
                                                <p className='card-text' style={{ fontSize: '14px', marginTop: '15px' }}>
                                                    <strong>Watch Time:</strong>{' '}
                                                    {formatTime(course.totalWatchTime || 0)}
                                                </p>
                                                <p className='card-text' style={{ fontSize: '14px' }}>
                                                    <strong>Course Duration:</strong>{' '}
                                                    {formatTime(course.totalDuration || 0)}
                                                </p>
                                                <p className='card-text' style={{ fontSize: '14px' }}>
                                                    <strong>Last Updated:</strong>{' '}
                                                    {course.lastUpdated ? new Date(course.lastUpdated).toLocaleString() : 'Not started'}
                                                </p>

                                                {/* Continue Button */}
                                                <button
                                                    className='btn btn-primary'
                                                    style={{ marginTop: '15px', width: '100%' }}
                                                    onClick={() => continueCourse(course.id)}
                                                >
                                                    Continue Course
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className='alert alert-info' role='alert'>
                                <h4 className='alert-heading'>No Enrolled Courses Yet!</h4>
                                <p>You haven't enrolled in any courses yet. Start learning today!</p>
                                <hr />
                                <Link to="/home" className='btn btn-primary'>
                                    Browse Courses
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div style={{ textAlign: 'center', marginTop: '50px' }}>
                    <h2>Please Login</h2>
                    <p style={{ fontSize: '18px', marginTop: '20px' }}>You need to login to view your profile</p>
                    <Link to="/login" className='btn btn-primary' style={{ marginTop: '20px', padding: '10px 30px', fontSize: '16px' }}>
                        Go to Login
                    </Link>
                </div>
            )}
        </div>
    );
}

export default Profile;
