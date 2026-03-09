export const getCourses = () => {
  return fetch("http://localhost:3000/courses")
    .then(res => res.json())
    .then(data => ({ data }));
};

// Get a single course
export const getCourseById = (courseId) => {
  return fetch(`http://localhost:3000/courses/${courseId}`)
    .then(res => res.json())
    .then(data => ({ data }));
};

// Enrollment management functions
// Note: Enrollments are tracked via progress data stored locally.
// When a user enrolls, a progress entry is created on first visit to the course.

export const enrollCourse = (userId, courseId) => {
  // Create initial enrollment record
  const enrollmentData = {
    userId,
    courseId,
    enrolledDate: new Date().toISOString(),
    watchTimePerVideo: {},
    totalWatchTime: 0,
    currentVideoIndex: 0,
  };

  // Store enrollment record in localStorage
  const enrollmentKey = `course_progress_${userId}_${courseId}`;
  localStorage.setItem(enrollmentKey, JSON.stringify(enrollmentData));

  return Promise.resolve(enrollmentData);
};

// Get user's enrolled courses
export const getUserEnrolledCourses = (userId) => {
  const enrolledCourses = [];

  // Search through all localStorage entries for this user's enrollments
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(`course_progress_${userId}_`)) {
      const data = JSON.parse(localStorage.getItem(key));
      enrolledCourses.push(data);
    }
  }

  return Promise.resolve(enrolledCourses);
};

// Save course progress - tracks watch time and video progress
export const saveCourseProgress = (userId, courseId, progressData) => {
  const key = `course_progress_${userId}_${courseId}`;
  const data = {
    userId,
    courseId,
    ...progressData,
    lastUpdated: new Date().toISOString()
  };

  localStorage.setItem(key, JSON.stringify(data));
  return Promise.resolve(data);
};

// Get course progress for specific user and course
export const getCourseProgress = (userId, courseId) => {
  const key = `course_progress_${userId}_${courseId}`;
  const data = localStorage.getItem(key);
  return Promise.resolve(data ? JSON.parse(data) : null);
};

// Get all user course progresses
export const getAllUserCourseProgress = (userId) => {
  const progress = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(`course_progress_${userId}_`)) {
      const data = localStorage.getItem(key);
      progress.push(JSON.parse(data));
    }
  }

  return Promise.resolve(progress);
};

// Calculate progress percentage based on total video duration vs watch time
export const calculateProgressPercentage = (totalDuration, totalWatchTime) => {
  if (!totalDuration || totalDuration === 0) return 0;
  return Math.min(Math.round((totalWatchTime / totalDuration) * 100), 100);
};

// Get enrollment status - check if user has enrolled in a course
export const isUserEnrolled = (userId, courseId) => {
  const key = `course_progress_${userId}_${courseId}`;
  return localStorage.getItem(key) !== null;
};

// Remove enrollment (unenroll from course)
export const unenrollCourse = (userId, courseId) => {
  const key = `course_progress_${userId}_${courseId}`;
  localStorage.removeItem(key);
  return Promise.resolve(true);
};

// Get all users that have enrolled in a specific course
export const getCourseEnrollments = (courseId) => {
  const enrollments = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.includes(`${courseId}`) && key.startsWith('course_progress_')) {
      const data = JSON.parse(localStorage.getItem(key));
      enrollments.push(data);
    }
  }

  return Promise.resolve(enrollments);
};





//no guest access to course content, must enroll first, then can access course content and progress is tracked via localStorage with user-specific keys.
//make the 