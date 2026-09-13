import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Professional Trading Signals & Strategies</h1>
          <p>Get real-time trading signals, advanced indicators, and proven strategies to maximize your profits</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Browse Products</button>
            <button className="btn btn-secondary">View Demo</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>10,000+</h3>
              <p>Active Traders</p>
            </div>
            <div className="stat">
              <h3>500+</h3>
              <p>Trading Products</p>
            </div>
            <div className="stat">
              <h3>78%</h3>
              <p>Win Rate</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="chart-placeholder">
            <div className="chart-bar bar-1"></div>
            <div className="chart-bar bar-2"></div>
            <div className="chart-bar bar-3"></div>
            <div className="chart-bar bar-4"></div>
            <div className="chart-bar bar-5"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
