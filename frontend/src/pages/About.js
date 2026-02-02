import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="about-text">
              <h1>About GRABIT</h1>
              <p className="about-subtitle">Your Trusted Shopping Destination</p>
              <p className="about-description">
                At GRABIT, we believe shopping should be an experience filled with joy and excitement. 
                We carefully curate premium products across multiple categories to bring you the best 
                quality items at competitive prices.
              </p>
              <p className="about-description">
                Every order is packed with love and care just for you. Our commitment to excellence 
                ensures that your shopping experience is seamless from browsing to delivery.
              </p>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=700&fit=crop&crop=faces" 
                alt="Happy Shopping" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="about-features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">🎁</div>
              <h3>Quality Products</h3>
              <p>We source only the finest products from trusted brands and suppliers</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Quick and reliable shipping to get your orders to you on time</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">💝</div>
              <h3>Packed with Love</h3>
              <p>Every order is carefully packed with attention to detail</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Shopping</h3>
              <p>Your data and transactions are protected with top-level security</p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-mission">
        <div className="container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              To make premium shopping accessible to everyone while maintaining the highest 
              standards of quality and customer service. We strive to create a shopping 
              experience that brings joy and satisfaction to every customer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
