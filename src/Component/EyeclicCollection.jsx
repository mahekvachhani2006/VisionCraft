import React from 'react';
import '../Styling/EyeclicCollection.css';

import BannerImg from '../Images/Eyeclic Collection.png';

const EyeclicCollection = () => {
  return (
    // Main wrapper for the entire Eyeclic collection section
    <div className="collection-section">

      {/* Centered container with max-width for consistent layout */}
      <div className="collection-container">

        {/* Decorative heading with lines on both sides */}
        <div className="collection-header">
          <div className="header-line"></div>
          <h2 className="collection-title">EYECLIC COLLECTION</h2>
          <div className="header-line"></div>
        </div>

        {/* Main promotional banner image (the red-box highlighted area) */}
        <div className="collection-banner">
          <img
            src={BannerImg}
            alt="Eyeclic Sharp Clear Style Vision Collection"
          />
        </div>

      </div>
    </div>
  );
};

export default EyeclicCollection;