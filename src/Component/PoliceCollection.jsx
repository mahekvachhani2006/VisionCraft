import React from 'react';
import '../Styling/PoliceCollection.css';
import PoliceBannerImg from '../Images/PoliceCollection.png';

const PoliceCollection = () => {
  return (
    <div className="police-section">
      <div className="police-container">

        {/* POLICE COLLECTION Heading */}
        <div className="police-header">
          <div className="header-line"></div>
          <h2 className="police-title">POLICE COLLECTION</h2>
          <div className="header-line"></div>
        </div>

        {/* Main banner*/}
        <div className="police-banner-box">
          <img src={PoliceBannerImg} alt="Police Collection Banner" />
        </div>

      </div>
    </div>
  );
};

export default PoliceCollection;