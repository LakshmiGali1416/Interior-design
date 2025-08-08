import { NavLink } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaImages, FaCogs, FaHeart, FaEnvelope } from 'react-icons/fa'; // Import icons
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          🏠 Interior Design
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" className="nav-link" activeclassname="active" end>
            <FaHome className="nav-icon" /> Home
          </NavLink>
          <NavLink to="/about" className="nav-link" activeclassname="active">
            <FaInfoCircle className="nav-icon" /> About
          </NavLink>
          <NavLink to="/gallery" className="nav-link" activeclassname="active">
            <FaImages className="nav-icon" /> Gallery
          </NavLink>
          <NavLink to="/services" className="nav-link" activeclassname="active">
            <FaCogs className="nav-icon" /> Services
          </NavLink>
          <NavLink to="/favorites" className="nav-link" activeclassname="active">
            <FaHeart className="nav-icon" /> Favorites
          </NavLink>
          <NavLink to="/contact" className="nav-link" activeclassname="active">
            <FaEnvelope className="nav-icon" /> Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
