import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '📊',
      title: 'Real-Time Signals',
      description: 'Get instant trading signals delivered to your platform',
    },
    {
      icon: '🔧',
      title: 'Advanced Indicators',
      description: 'Use our cutting-edge technical analysis indicators',
    },
    {
      icon: '📈',
      title: 'Proven Strategies',
      description: 'Access backtested and verified trading strategies',
    },
    {
      icon: '🔔',
      title: 'Instant Notifications',
      description: 'Never miss a trading opportunity with real-time alerts',
    },
    {
      icon: '📱',
      title: 'Multi-Platform',
      description: 'Works seamlessly with TradingView, MetaTrader, and more',
    },
    {
      icon: '🛡️',
      title: 'Risk Management',
      description: 'Built-in risk management tools to protect your capital',
    },
  ];

  return (
    <section className="features">
      <div className="container">
        <h2 className="section-title">Why Choose Trading Hub?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
