import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'John Smith',
      role: 'Forex Trader',
      text: 'Trading Hub signals have increased my win rate by 35%. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      role: 'Crypto Trader',
      text: 'The strategies provided are well-researched and actually work. Worth every penny.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Swing Trader',
      text: 'Best trading platform I\'ve used. The indicators are accurate and reliable.',
      rating: 5,
    },
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Users Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="rating">
                {'★'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
