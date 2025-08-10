import React from 'react';
import './contactUs.css';

const ContactUs = () => {
  return (
    <section id='contactUs' className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="logo">Nike</h2>
          <p>
            Get shoes ready for the new term at your nearest Nike store. Find
            Your perfect size in store. Get Rewards
          </p>
          <div className="social-icons">
            <a href="#"><img src="./facebook.png" alt="Facebook" /></a>
            <a href="#"><img src="./instagram.png" alt="Instagram" /></a>
          </div>
        </div>
      </div>
      <div className="footer-links">
        <div className="footer-column">
          <h4>Products</h4>
          <ul>
            <li>Air Force 1</li>
            <li>Air Max 1</li>
            <li>Air Jordan 1</li>
            <li>Air Force 2</li>
            <li>Nike Waffle Racer</li>
            <li>Nike Cortez</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Help</h4>
          <ul>
            <li>About us</li>
            <li>FAQs</li>
            <li>How it works</li>
            <li>Privacy policy</li>
            <li>Payment policy</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Get in touch</h4>
          <ul>
            <li>customer@nike.com</li>
            <li>+92554862354</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright. All rights reserved.</p>
        <a href="#">Terms & Conditions</a>
      </div>
    </section>
  );
};

export default ContactUs;
