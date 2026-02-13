import React from 'react';
import '../Styling/OpiumCollection.css'; 
import OpiumBannerImg from '../Images/OpiumCollection.png'; 

const OpiumCollection = () => {
  return (
    // Main wrapper for the Opium collection section
    <div className="opium-section">
      
      {/* Centered container with max-width for consistent layout */}
      <div className="opium-container">
        
        {/* Decorative heading with lines on both sides */}
        <div className="opium-header">
          <div className="header-line"></div>
          <h2 className="opium-title">OPIUM COLLECTION</h2>
          <div className="header-line"></div>
        </div>

        {/* Main promotional banner image (the red-box highlighted area) */}
        <div className="opium-banner-box">
          <img 
            src={OpiumBannerImg} 
            alt="Opium Collection Banner" 
          />
        </div>
        
      </div>
    </div>
  );
};

export default OpiumCollection;