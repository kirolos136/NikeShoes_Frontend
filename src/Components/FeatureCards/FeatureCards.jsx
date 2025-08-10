import React from 'react';
import './FeatureCards.css';

const FeatureCards = () => {
  return (
    <div className="feature-cards">
      <div className="card">
        <div className="icon-circle">
          <img src="./shipping.png" alt="Shipping" />
        </div>
        <h3>Free shipping</h3>
        <p>Enjoy seamless shopping with our complimentary shipping service.</p>
      </div>

      <div className="card">
        <div className="icon-circle">
          <img src="./secure.png" alt="Secure Payment" />
        </div>
        <h3>Secure Payment</h3>
        <p>Experience worry-free transactions with our secure payment options.</p>
      </div>

      <div className="card">
        <div className="icon-circle">
          <img src="./love.png" alt="Customer Support" />
        </div>
        <h3>Love to help you</h3>
        <p>Our dedicated team is here to assist you every step of the way.</p>
      </div>
    </div>
  );
};

export default FeatureCards;
