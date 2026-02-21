import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Navbar.css';

function NavBar() {
  return (
    <div className="navbar">
      <div className="navrbar-brand">
        <Link to="/">Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/favorites" className="nav-link">
          Favourites
        </Link>
      </div>
    </div>
  );
}

export default NavBar;
