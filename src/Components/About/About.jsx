import React from 'react';
import "./About.css";

const About = () => {
  return (
    <section id='aboutUs' className='aboutSection'>
        <div className='aboutContentContainer'>
            <h2>We Provide You <span>Super
                <br />
                Quality</span> Shoes</h2>
            <p>
                Ensuring premium comfort and style. <br /> our meticulously
                crafted footwear is designed to elevate your experience. <br />
                providing you with unmatched quality, innovation, and a
                touch Of elegance. <br />
                Our dedication to detail and excellence ensures your
                satisfaction.
            </p>
            <button className='aboutButton'>
                View Details
            </button>
        </div>
        <div className='aboutImageContainer'>
            <img className='aboutImage' src="./nike_1.png" alt="" />
        </div>
    </section>
  )
}

export default About
