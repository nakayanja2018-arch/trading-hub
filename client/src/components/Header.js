import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <h1>Trading Hub</h1>
        </div>
        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home">Home</a>
          <a href="#signals">Signals</a>
          <a href="#indicators">Indicators</a>
          <a href="#strategies">Strategies</a>
          <a href="#about">About</a>
        </nav>
        <div className="auth-buttons">
          <button className="btn btn-secondary">Login</button>
          <button className="btn btn-primary">Sign Up</button>
        </div>
        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </button>
      </div>
    </header>
  );
};

export default Header;
