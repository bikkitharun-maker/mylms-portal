import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    // get user from localStorage
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      // for testing purpose create a user
      const defaultUser = { name: "Guest" };
      localStorage.setItem("user", JSON.stringify(defaultUser));
      setUser(defaultUser);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = document.getElementById("searchInput").value;

    if (searchValue.trim() !== "") {
      alert("Searching for: " + searchValue);
      console.log("Search keyword:", searchValue);
    } else {
      alert("Please enter something to search");
    }
  };

  return (
    <nav className="custom-navbar">
      <div className="container-fluid">

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarText"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarText">

          {/* Left side links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link-custom active" to="/">
                <span className="nav-icon">🏠</span>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link-custom" to="/about">
                <span className="nav-icon">ℹ️</span>
                About us
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link-custom" to="/courses">
                <span className="nav-icon">📚</span>
                Courses
              </Link>
            </li>

          </ul>

          {/* Right side links */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            {user && (
              <li className="nav-item">
                <Link className="nav-link-custom" to="/profile">
                  <span className="nav-icon">👤</span>
                  {user.name || 'Profile'}
                </Link>
              </li>
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;