import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>GRABIT</h3>
            <p>Every order is packed with love and care just for you</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/products">Products</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p><FiMail /> support@grabit.com</p>
            <p><FiPhone /> +91 6207374909</p>
            <p><FiMapPin /> Pune, Deccan Gymkhana</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 GrabIt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
