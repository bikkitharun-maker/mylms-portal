import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function StartCourse() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [watchTimePerVideo, setWatchTimePerVideo] = useState({});
    const [user, setUser] = useState(null);
    const [totalWatchTime, setTotalWatchTime] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState({});

    useEffect(() => {
        // Check if user is logged in
        const savedUser = localStorage.getItem('user');
        if (!savedUser) {
            navigate('/login');
            return;
        }
        const userData = JSON.parse(savedUser);
        setUser(userData);

        // Fetch course details
        fetch(`http://localhost:3000/courses/${id}`)
            .then(response => response.json())
            .then(data => setCourse(data))
            .catch(error => console.error('Error fetching course:', error));

        // Load saved progress for this user and course
        const savedProgress = localStorage.getItem(`course_progress_${userData.id}_${id}`);
        if (savedProgress) {
            try {
                const progress = JSON.parse(savedProgress);
                setCurrentVideoIndex(progress.currentVideoIndex || 0);
                setWatchTimePerVideo(progress.watchTimePerVideo || {});
                setTotalWatchTime(progress.totalWatchTime || 0);
            } catch (e) {
                console.error('Error loading progress:', e);
            }
        }
    }, [id, navigate]);

    // Track time spent watching current video
    useEffect(() => {
        if (!course || !course.videos || course.videos.length === 0 || !user) return;

        // Only track time if video is marked as playing
        if (!isVideoPlaying[currentVideoIndex]) return;

        const interval = setInterval(() => {
            setWatchTimePerVideo((prev) => {
                const updated = { ...prev };
                const videoIndex = currentVideoIndex.toString();
                updated[videoIndex] = (updated[videoIndex] || 0) + 1;
                return updated;
            });

            setTotalWatchTime((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [currentVideoIndex, course, user, isVideoPlaying]);

    // Save progress to localStorage
    useEffect(() => {
        if (course && user && course.videos) {
            const progressData = {
                courseId: id,
                userId: user.id,
                currentVideoIndex,
                watchTimePerVideo,
                totalWatchTime,
                lastUpdated: new Date().toISOString(),
            };
            localStorage.setItem(`course_progress_${user.id}_${id}`, JSON.stringify(progressData));
        }
    }, [currentVideoIndex, watchTimePerVideo, totalWatchTime, id, course, user]);

    const handleNextVideo = () => {
        if (currentVideoIndex < course.videos.length - 1) {
            setCurrentVideoIndex(currentVideoIndex + 1);
        }
    };

    const handlePreviousVideo = () => {
        if (currentVideoIndex > 0) {
            setCurrentVideoIndex(currentVideoIndex - 1);
        }
    };

    const calculateProgress = () => {
        if (!course || !course.videos) return 0;
        const totalDuration = course.totalDuration || 0;
        if (totalDuration === 0) return 0;
        const progressPercent = Math.min((totalWatchTime / totalDuration) * 100, 100);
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

    if (!course) {
        return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading course...</h2>;
    }

    if (!user) {
        return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Redirecting to login...</h2>;
    }

    if (!course.videos || course.videos.length === 0) {
        return (
            <div style={{ padding: '40px', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
                <div className="container">
                    <div className="alert alert-info">
                        <h4>No videos available for this course yet.</h4>
                        <p>Please check back later.</p>
                    </div>
                </div>
            </div>
        );
    }

    const currentVideo = course.videos[currentVideoIndex];
    const currentTopic = currentVideo.topic;

    return (
        <div style={{ padding: '0', minHeight: '100vh', backgroundColor: '#f8f9fa', display: 'flex', flexDirection: 'column' }}>
            {/* Fixed Video Player */}
            <div style={{
                position: 'fixed',
                bottom: 20,
                right: 20,
                width: '380px',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                zIndex: 1000,
                maxHeight: '500px',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{
                    backgroundColor: '#667eea',
                    color: 'white',
                    padding: '12px',
                    borderRadius: '8px 8px 0 0',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <span>Now Playing</span>
                    <span style={{ fontSize: '12px', opacity: 0.9 }}>Video {currentVideoIndex + 1}/{course.videos.length}</span>
                </div>
                <div style={{
                    padding: '12px',
                    flex: 1,
                    overflowY: 'auto'
                }}>
                    <p style={{ margin: '0 0 10px 0', fontSize: '13px', fontWeight: 'bold', color: '#333' }}>
                        {currentTopic}
                    </p>
                    {/* YouTube Video Embed - Smaller for floating player */}
                    <div style={{ marginBottom: '12px' }}>
                        <iframe
                            width="100%"
                            height="200"
                            src={currentVideo.url}
                            title={currentTopic}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            onPlay={() => {
                                setIsVideoPlaying((prev) => ({
                                    ...prev,
                                    [currentVideoIndex]: true,
                                }));
                            }}
                            onPause={() => {
                                setIsVideoPlaying((prev) => ({
                                    ...prev,
                                    [currentVideoIndex]: false,
                                }));
                            }}
                        ></iframe>
                    </div>

                    {/* Video Info */}
                    <div style={{ fontSize: '12px', color: '#666', marginBottom: '12px' }}>
                        <p style={{ margin: '5px 0' }}>
                            <strong>Duration:</strong> {formatTime(currentVideo.duration || 0)}
                        </p>
                        <p style={{ margin: '5px 0' }}>
                            <strong>Watched:</strong> {formatTime(watchTimePerVideo[currentVideoIndex.toString()] || 0)}
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            onClick={handlePreviousVideo}
                            className="btn btn-sm btn-outline-secondary"
                            disabled={currentVideoIndex === 0}
                            style={{ flex: 1, fontSize: '12px' }}
                        >
                            Previous
                        </button>
                        <button
                            onClick={handleNextVideo}
                            className="btn btn-sm btn-outline-primary"
                            disabled={currentVideoIndex === course.videos.length - 1}
                            style={{ flex: 1, fontSize: '12px' }}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: '40px', overflowY: 'auto', marginRight: 0 }}>
                <div className="container-fluid">
                    <div className="row mb-4">
                        <div className="col-md-8">
                            <h2>{course.title}</h2>
                            <p><strong>Instructor:</strong> {course.instructor}</p>
                            <p><strong>Duration:</strong> {course.duration}</p>
                        </div>
                        <div className="col-md-4" style={{ textAlign: 'right' }}>
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">Course Progress</h5>
                                    <div className="progress" style={{ height: '25px' }}>
                                        <div
                                            className="progress-bar bg-success"
                                            role="progressbar"
                                            style={{ width: `${calculateProgress()}%` }}
                                            aria-valuenow={calculateProgress()}
                                            aria-valuemin="0"
                                            aria-valuemax="100"
                                        >
                                            {calculateProgress()}%
                                        </div>
                                    </div>
                                    <p style={{ marginTop: '10px', fontSize: '14px' }}>
                                        <strong>Watch Time:</strong> {formatTime(totalWatchTime)}
                                    </p>
                                    <p style={{ fontSize: '14px' }}>
                                        <strong>Total Duration:</strong> {formatTime(course.totalDuration || 0)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-8">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">
                                        Course Content & Materials
                                    </h4>
                                    <p style={{ color: '#666', fontSize: '14px' }}>
                                        The video player is displayed in the bottom right corner. You can now scroll through course materials and videos list while watching!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Video List Sidebar */}
                        <div className="col-md-4">
                            <div className="card">
                                <div className="card-header bg-primary text-white">
                                    <h5 style={{ margin: 0 }}>Course Videos ({course.videos.length})</h5>
                                </div>
                                <div className="card-body" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                        {course.videos.map((video, index) => (
                                            <li
                                                key={index}
                                                onClick={() => setCurrentVideoIndex(index)}
                                                style={{
                                                    padding: '12px',
                                                    marginBottom: '8px',
                                                    backgroundColor: currentVideoIndex === index ? '#e7f3ff' : '#f9f9f9',
                                                    border: currentVideoIndex === index ? '2px solid #667eea' : '1px solid #ddd',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    fontWeight: currentVideoIndex === index ? 'bold' : 'normal',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <div style={{ flex: 1, minWidth: 0 }}>
                                                        <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}>
                                                            {index + 1}. {video.topic}
                                                        </p>
                                                        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                                                            Duration: {formatTime(video.duration || 0)}
                                                        </p>
                                                    </div>
                                                </div>
                                                {watchTimePerVideo[index.toString()] && (
                                                    <div style={{ fontSize: '11px', color: '#667eea', marginTop: '3px' }}>
                                                        Watched: {formatTime(watchTimePerVideo[index.toString()])}
                                                    </div>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StartCourse;

