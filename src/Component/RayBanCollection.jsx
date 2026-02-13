import React from 'react';
import '../Styling/RayBanCollection.css'; 
import RayBanBannerImg from '../Images/RayBanCollection.png'; 

const RayBanCollection = () => {
  return (
    <div className="rayban-section">
      <div className="rayban-container">
        
        {/* RAY-BAN COLLECTION Heading */}
        <div className="rayban-header">
          <div className="header-line"></div>
          <h2 className="rayban-title">RAY-BAN COLLECTION</h2>
          <div className="header-line"></div>
        </div>

        {/* main banner*/}
        <div className="rayban-banner-box">
          <img src={RayBanBannerImg} alt="Ray-Ban Collection Banner" />
        </div>
        
      </div>
    </div>
  );
};

export default RayBanCollection;