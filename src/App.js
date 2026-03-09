import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Header from './Components/Header';
import Home from './Components/Home';
import Login from './Components/Login';
import Signup from './Components/Signup';
import Aboutus from './Components/Aboutus';
import Courses from './Components/Courses';
import Knowmore from './Components/Knowmore';
import Profile from './Components/Profile';
import StartCourse from './Components/StartCourse';
// import Footer from './Components/Footer';
function App() {
  return (
    <div>
      <Router>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/knowmore/:id" element={<Knowmore />} />
          <Route path="/start-course/:id" element={<StartCourse />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </Router>
      {/* <Footer /> */}
    </div>
  );
}

export default App;
