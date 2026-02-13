import React from 'react';
import { useNavigate } from "react-router-dom"; 
import "../Styling/ScreenGlassesMenu.css"; 

const ScreenGlassesMenu = () => {
  const navigate = useNavigate(); 

  const menuData = {
    Gender: ["Men", "Women", "Kids", "Unisex"],
    "Frame Type": ["Full Rim"],
    "Frame Shape": ["Rectangle", "Square"],
    Brands: ["Eyeclic"]
  };

  const handleItemClick = (title, item) => {
    const formattedItem = item.toLowerCase().replace(" ", "-");
    navigate(`/ScreenGlasses/${formattedItem}`);
  };

  return (
    <div className="mega-menu-container">
      <div className="mega-menu-content">
        {Object.entries(menuData).map(([title, items]) => (
          <div key={title} className="menu-column">
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li 
                  key={item} 
                  onClick={() => handleItemClick(title, item)} 
                  style={{ cursor: "pointer" }} 
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScreenGlassesMenu;