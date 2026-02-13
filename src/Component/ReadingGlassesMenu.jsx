import React from "react";
import { useNavigate } from "react-router-dom"; // ૧. આ લાઈન સૌથી ઉપર ઉમેરો
import "../Styling/ReadingGlassesMenu.css";

const ReadingGlassesMenu = () => {
  const navigate = useNavigate(); // ૨. આ લાઈન કમ્પોનન્ટની અંદર સૌથી ઉપર ઉમેરો

  const menuData = {
    Gender: ["Men", "Women", "Kids", "Unisex"],
    "Frame Type": ["Full Rim"],
    "Frame Shape": ["Rectangle"],
    Brands: ["Eyeclic"],
  };

  const handleItemClick = (title, item) => {
    // હવે 'navigate' કામ કરશે કારણ કે આપણે તેને ઉપર define કર્યું છે
    if (title === "Gender") {
      navigate(`/ReadingGlasses/${item.toLowerCase()}`);
    } 
    else if (title === "Frame Type") {
      if (item === "Full Rim") navigate("/ReadingGlasses/full-rim");
    } 
    else if (title === "Frame Shape") {
      if (item === "Rectangle") navigate("/ReadingGlasses/rectangle");
    } 
    else if (title === "Brands") {
      if (item === "Eyeclic") navigate("/ReadingGlasses/eyeclic");
    }
  };

  return (
    <div className="mega-menu-container">
      <div className="mega-menu-content">
        {Object.entries(menuData).map(([title, items]) => (
          <div
            key={title}
            className={`menu-column ${title === "Brands" ? "brands-column" : ""}`}
          >
            <h3>{title}</h3>
            <ul>
              {items.map((item) => {
                // Gender, Frame Type અને Frame Shape (Aviator & Cat-Eye) ને લિંક બનાવવા માટે
                const isLink =
                  title === "Gender" ||
                  title === "Frame Type" ||
                  title === "Brands" ||
                  (title === "Frame Shape" &&
                    (item === "Eyeclic" || item === "Rectangle"));
                return (
                  <li
                    key={item}
                    onClick={() => handleItemClick(title, item)}
                    style={{
                      cursor: isLink ? "pointer" : "default",
                      color: isLink ? "#121111" : "inherit",
                      fontWeight: isLink ? "500" : "normal",
                    }}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReadingGlassesMenu;
