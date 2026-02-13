import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 

import EyeglassesMenu from './EyeglassesMenu';
import SunglassesMenu from './SunglassesMenu';
import ReadingGlassesMenu from './ReadingGlassesMenu';
import ScreenGlassesMenu from './ScreenGlassesMenu';

import "../Styling/Navbar.css";

const Navbar = ({ onSignInClick }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate();

  const handleMouseEnter = (menuName) => {
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  return (
    <div className="header-container" onMouseLeave={handleMouseLeave}>

      <div className="top-bar">
        <div className="logo-section" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">👓</span>
          <span className="logo-text">eyeclic</span>
        </div>

        <div className="contact-info">📞 91040 33560</div>

        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="What are you looking for?" />
        </div>

        <div className="user-actions">
          <span onClick={onSignInClick} style={{ cursor: 'pointer' }}>
            Sign In & Sign Up
          </span>

          <span onClick={() => navigate('/wishlist')} style={{ cursor: 'pointer' }}>
            ♡ Wishlist
          </span>
          
          <span onClick={() => navigate('/checkout')} style={{ cursor: 'pointer' }}>
            🛒 Cart
          </span>
        </div>
      </div>

      <nav className="nav-menu">
        <ul>
          <li
            onMouseEnter={() => handleMouseEnter('eyeglasses')}
            onClick={() => navigate('/eyeglasses/men')} 
            style={{
              cursor: 'pointer',
              color: activeMenu === 'eyeglasses' ? '#0d0d0c'  : 'inherit',
            }}
          >
            EYEGLASSES {activeMenu === 'eyeglasses' ? '▴' : '▾'}
          </li>

          <li
            onMouseEnter={() => handleMouseEnter('sunglasses')}
            style={{
              cursor: 'pointer',
              color: activeMenu === 'sunglasses' ? '#090909' : 'inherit'
            }}
          >
            SUNGLASSES {activeMenu === 'sunglasses' ? '▴' : '▾'}
          </li>

          <li
            onMouseEnter={() => handleMouseEnter('reading')}
            style={{
              cursor: 'pointer',
              color: activeMenu === 'reading' ? '#0c0c0c' : 'inherit'
            }}
          >
            READING GLASSES {activeMenu === 'reading' ? '▴' : '▾'}
          </li>

          <li
            onMouseEnter={() => handleMouseEnter('screen')}
            style={{
              cursor: 'pointer',
              color: activeMenu === 'screen' ? '#0c0b0b' : 'inherit'
            }}
          >
            SCREEN GLASSES {activeMenu === 'screen' ? '▴' : '▾'}
          </li>

          <li onClick={() => navigate('/contact-lenses')} style={{ cursor: 'pointer' }}>
            CONTACT LENSES
          </li>

          <li onClick={() => navigate('/accessories')} style={{ cursor: 'pointer' }}>
            ACCESSORIES
          </li>
        </ul>
      </nav>

      {activeMenu && (
        <div
          className="mega-menu-wrapper"
          onMouseEnter={() => handleMouseEnter(activeMenu)}
        >
          {/* EyeglassesMenu ની અંદર તમારે Men પર onClick લગાડવું પડશે */}
          {activeMenu === 'eyeglasses' && <EyeglassesMenu />}
          {activeMenu === 'sunglasses' && <SunglassesMenu />}
          {activeMenu === 'reading' && <ReadingGlassesMenu />}
          {activeMenu === 'screen' && <ScreenGlassesMenu />}
        </div>
      )}
    </div>
  );
};

export default Navbar;