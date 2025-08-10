import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <div className="testimonials-container">
      <h2 className="section-title">What <span className='section-title-span'>Our Customers</span> Say</h2>

      <div className="testimonials-cards">
        <div className="testimonial-card">
          <p className="testimonial-text">
            “Absolutely love the quality of the shoes! They are comfortable and stylish. I’ll definitely order again.”
          </p>
          <h4 className="testimonial-author">– Sarah A., Toronto</h4>
        </div>

        <div className="testimonial-card">
          <p className="testimonial-text">
            “Fast delivery and secure payment process. I'm impressed by how smooth the experience was.”
          </p>
          <h4 className="testimonial-author">– James K., Vancouver</h4>
        </div>

        <div className="testimonial-card">
          <p className="testimonial-text">
            “Customer service was fantastic. They helped me with my order immediately. Highly recommend this store!”
          </p>
          <h4 className="testimonial-author">– Emma R., Montreal</h4>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
