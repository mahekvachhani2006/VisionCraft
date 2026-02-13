import React, { useState, useEffect } from 'react';
import BannerImg1 from '../Images/Banner/Banner1.png';
import BannerImg2 from '../Images/Banner/Banner2.png';
import BannerImg3 from '../Images/Banner/Banner3.png';
import BannerImg4 from '../Images/Banner/Banner4.png';
import BannerImg5 from '../Images/Banner/Banner5.png';
import BannerImg6 from '../Images/Banner/Banner6.png';

import "../Styling/Banner.css";

const Banner = () => {
  // Array of all banner images
  const images = [
    BannerImg1,
    BannerImg2,
    BannerImg3,
    BannerImg4,
    BannerImg5,
    BannerImg6
  ];

  // State to track which image is currently shown (0 to 5)
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play: change slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // 4000ms = 4 seconds

    // Cleanup: clear interval when component unmounts
    return () => clearInterval(timer);
  }, [images.length]); // Dependency only on length → prevents unnecessary re-runs

  // Go to next slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Go to previous slide (handles wrap-around with + length)
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <section className="banner-section">

      {/* Full-size background image with fade animation */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={images[currentIndex]}
          alt={`Banner slide ${currentIndex + 1}`}
          className="banner-img-main fade-anim"
          key={currentIndex}
        />
      </div>

      {/* Left navigation arrow */}
      <button
        className="nav-arrow left-btn"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        &#10094;  {/* Left chevron */}
      </button>

      {/* Right navigation arrow */}
      <button
        className="nav-arrow right-btn"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#10095;  {/* Right chevron */}
      </button>

      {/* Gradient overlay at bottom to improve text readability (if any text is added later) */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>

    </section>
  );
};

export default Banner;