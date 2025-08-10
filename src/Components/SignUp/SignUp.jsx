import React from 'react';
import './SignUp.css';

const NewsletterSignup = () => {
  return (
    <div className="newsletter-container">
      <h2 className="newsletter-title">
        Stay in the Loop — Sign up for <span className='newsletter-title-span'>Updates & Offers</span>
      </h2>
      <form className="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email"
          className="newsletter-input"
        />
        <button type="submit" className="newsletter-button">
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsletterSignup;
