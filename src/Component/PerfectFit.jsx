import React from 'react';
import "../Styling/PerfectFit.css";

import Eyeglasses1Img from "../Images/PerfectFit/Eyeglasses-1.png";
import SunglassesImg from "../Images/PerfectFit/Sunglasses.png";
import ZeroPowerImg from "../Images/PerfectFit/Zero-Power.png";
import PremiumImg from "../Images/PerfectFit/Premium.png";
import PowerSunglassImg from "../Images/PerfectFit/Power-sunglass.png";

const PerfectFit = () => {
  return (
    <section className="perfect-fit-section">
      <div className="section-header">
        <div className="title-wrapper">
          <div className="line"></div>
          <h1 className="section-title">FIND THE PERFECT FIT</h1>
          <div className="line"></div>
        </div>
      </div>

      <div className="main-grid-container">
        <div className="left-column">
          <div className="top-banner-box">
            <img src={Eyeglasses1Img} alt="Eyeclic Banner" />
          </div>
          <div className="bottom-small-boxes">
            <div className="small-box">
              <img src={ZeroPowerImg} alt="Eye Protection" />
            </div>
            <div className="small-box">
              <img src={PremiumImg} alt="Lens Care" />
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="sand-box">
            <img src={SunglassesImg} alt="Sunglasses" />
          </div>

          <div className="vertical-model-box">
            <img src={PowerSunglassImg} alt="Model" />
            <div className="vertical-text">SUNGLASSES</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerfectFit;