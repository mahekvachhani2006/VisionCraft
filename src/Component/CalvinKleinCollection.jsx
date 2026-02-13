import React from 'react';
import '../Styling/CalvinKleinCollection.css'; 
import CKBannerImg from '../Images/CalvinKleinCollection.png'; 

const CalvinKleinCollection = () => {
  return (
    <div className="brand-section">
      <div className="brand-header">
        <div className="header-line"></div>
        <h2 className="brand-title">CALVIN KLEIN COLLECTION</h2>
        <div className="header-line"></div>
      </div>
      <div className="brand-banner">
        <img src={CKBannerImg} alt="Calvin Klein Collection" />
      </div>
    </div>
  );
};

export default CalvinKleinCollection;