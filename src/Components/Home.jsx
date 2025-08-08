import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to My Interior Design</h1>
        <p>
          I'm a passionate web developer focused on building responsive and interactive web applications.
        </p>
        <Link to="/about" className="home-btn">
          Learn More About Me
        </Link>
      </div>
    </div>
  );
}

export default Home;
