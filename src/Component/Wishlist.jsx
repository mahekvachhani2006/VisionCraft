import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import '../Styling/Wishlist.css';

const Wishlist = () => {
  const navigate = useNavigate();

  return (
    <div className="wishlist-page-wrapper">
      <div className="wishlist-container">
        <div className="wishlist-empty-content">
          <div className="empty-heart-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </div>
          
          <h1 className="wishlist-title">Your Wishlist is Empty</h1>
          
          <p className="wishlist-text">
            Save items you love by clicking the heart icon on any product. 
            They'll appear here for easy access later.
          </p>

          <button className="find-favorites-button" onClick={() => navigate('/')}>
            Find Your Favorites
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Wishlist;