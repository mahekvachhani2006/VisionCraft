import React from 'react';
import '../Styling/CarreraCollection.css'; 
import CarreraBannerImg from '../Images/CarreraCollection.png'; 

const CarreraCollection = () => {
  return (
    <div className="brand-section">
      <div className="brand-header">
        <div className="header-line"></div>
        <h2 className="brand-title">CARRERA COLLECTION</h2>
        <div className="header-line"></div>
      </div>
      <div className="brand-banner">
        <img src={CarreraBannerImg} alt="Carrera Collection" />
      </div>
    </div>
  );
};

export default CarreraCollection;