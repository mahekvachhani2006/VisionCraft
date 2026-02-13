import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const formatPath = (name) => {
    return name.split(" (")[0].toLowerCase().replace(/\s+/g, "-");
  };

  const handleFilterChange = (name) => {
    const path = formatPath(name);
    if (location.pathname.includes(path)) {
      navigate("/eyeglasses/men");
    } else {
      navigate(`/eyeglasses/${path}`);
    }
  };

  // Toggle Sections states
  const [isShapeOpen, setIsShapeOpen] = useState(true);
  const [isBrandOpen, setIsBrandOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isColorOpen, setIsColorOpen] = useState(true);
  const [isGenderOpen, setIsGenderOpen] = useState(true);
  const [isFrameSizeOpen, setIsFrameSizeOpen] = useState(true);
  const [isMaterialOpen, setIsMaterialOpen] = useState(true);

  // Updated data as per your latest list
  const frameTypes = ["Full Rim (473)", "Rimless (29)", "Half Rim (36)"];
  const frameShapes = [
    "Aviator (7)",
    "Round (10)",
    "Oval (19)",
    "Square (248)",
    "Rectangle (184)",
    "Geometric (21)",
    "Cat-Eye (9)",
    "Wayfarer (28)",
    "Clubmaster (1)",
    "Navigator (10)",
    "Oversized (1)",
  ];
  const brands = [
    "Eyeclic (97)",
    "Fila (16)",
    "Carrera (11)",
    "Calvin Klein (22)",
    "Globus (80)",
    "Vogue (8)",
    "Police (21)",
    "Ray-Ban (13)",
    "Tommy Hilfiger (27)",
    "Royal-Enfield (17)",
    "Opium (1)",
    "K&D (69)",
    "Esprit (29)",
    "Stepper (16)",
    "Polaroid (2)",
    "William Morris (9)",
    "S9 (2)",
    "Intense Focus (28)",
    "Jorgio Premiera (50)",
    "Mikael Anzel (5)",
    "Goldstar (11)",
    "Transmit (4)",
  ];
  const prices = [
    "₹0 - ₹1000 (84)",
    "₹1000 - ₹2000 (134)",
    "₹2000 - ₹5000 (173)",
    "₹5000 - ₹10000 (142)",
    "Above ₹10000 (5)",
  ];
  const frameColors = [
    "Black (165)",
    "White (1)",
    "Dark Blue (8)",
    "Navy Blue (5)",
    "Sky Blue (1)",
    "Brown (26)",
    "Purple (4)",
    "Golden (8)",
    "Matte Blue (14)",
    "Matte Black (28)",
    "Transparent Blue (13)",
    "Transparent (6)",
    "Gray (27)",
    "DA (4)",
    "Mist Grey Blue (4)",
    "Rose Smoke (1)",
    "Silver (4)",
    "Gun Metal (8)",
    "Shiny khaki (1)",
    "Transparent Light Brown (5)",
    "Tortoiseshell (10)",
    "Dark Gray (8)",
    "Green (2)",
    "Black + Blue (11)",
    "Black + Silver (23)",
    "Black + Gold (11)",
    "Black + Brown (8)",
    "Black + tortoise (3)",
    "Black + Transparent (11)",
    "Dark Green (3)",
    "Transparent Grey (24)",
    "Black + Red (3)",
    "Glossy Milky White (3)",
    "Glossy Light Blue (4)",
    "Glossy Gray (5)",
    "Matte White + Black (7)",
    "Glossy Black (7)",
    "Matte Light Blue + Blue (7)",
    "Glossy Gray + Black (6)",
    "Glossy Blue (3)",
    "Matte Gray + Black (3)",
    "Combo (43)",
  ];
  const genders = ["Men (538)", "Women (541)", "Kids (54)", "Unisex (510)"];
  const frameSizes = ["Small (8)", "Medium (299)", "Large (225)", "Extra Large (6)"];
  const frameMaterials = [
    "Plastic (78)",
    "Metal (63)",
    "Acetate (135)",
    "Ultem (24)",
    "TR90 (97)",
    "Titanium (26)",
    "Metal + Acetate (36)",
    "Injected (4)",
    "Plastic + Metal (67)",
    "Polyamide (4)",
    "Nylon (1)",
    "Gold (2)",
  ];

  return (
    <aside className="eg-sidebar">
      {/* 1. Frame Type */}
      <div className="filter-group">
        <h3>Frame Type</h3>
        {frameTypes.map((type) => (
          <label key={type}>
            <input
              type="checkbox"
              checked={location.pathname.includes(formatPath(type))}
              onChange={() => handleFilterChange(type)}
            />
            {type}
          </label>
        ))}
      </div>

      {/* 2. Frame Shape */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsShapeOpen(!isShapeOpen)}>
          <h3>Frame Shape</h3>
          <span className={`toggle-icon ${isShapeOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isShapeOpen && (
          <div className="filter-list scrollable-list">
            {frameShapes.map((shape) => (
              <label key={shape}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(shape))}
                  onChange={() => handleFilterChange(shape)}
                />{" "}
                {shape}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 3. Brand */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsBrandOpen(!isBrandOpen)}>
          <h3>Brand</h3>
          <span className={`toggle-icon ${isBrandOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isBrandOpen && (
          <div className="filter-list scrollable-list">
            {brands.map((brand) => (
              <label key={brand}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(brand))}
                  onChange={() => handleFilterChange(brand)}
                />{" "}
                {brand}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 4. Price */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsPriceOpen(!isPriceOpen)}>
          <h3>Price</h3>
          <span className={`toggle-icon ${isPriceOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isPriceOpen && (
          <div className="filter-list">
            {prices.map((price) => (
              <label key={price}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(price))}
                  onChange={() => handleFilterChange(price)}
                />{" "}
                {price}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 5. Frame Color */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsColorOpen(!isColorOpen)}>
          <h3>Frame Color</h3>
          <span className={`toggle-icon ${isColorOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isColorOpen && (
          <div className="filter-list scrollable-list">
            {frameColors.map((color) => (
              <label key={color}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(color))}
                  onChange={() => handleFilterChange(color)}
                />{" "}
                {color}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 6. Gender */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsGenderOpen(!isGenderOpen)}>
          <h3>Gender</h3>
          <span className={`toggle-icon ${isGenderOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isGenderOpen && (
          <div className="filter-list">
            {genders.map((gender) => (
              <label key={gender}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(gender))}
                  onChange={() => handleFilterChange(gender)}
                />{" "}
                {gender}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 7. Frame Size */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsFrameSizeOpen(!isFrameSizeOpen)}>
          <h3>Frame Size</h3>
          <span className={`toggle-icon ${isFrameSizeOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isFrameSizeOpen && (
          <div className="filter-list">
            {frameSizes.map((size) => (
              <label key={size}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(size))}
                  onChange={() => handleFilterChange(size)}
                />{" "}
                {size}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 8. Frame Material */}
      <div className="filter-group">
        <div className="filter-header" onClick={() => setIsMaterialOpen(!isMaterialOpen)}>
          <h3>Frame Material</h3>
          <span className={`toggle-icon ${isMaterialOpen ? "up" : "down"}`}>⌃</span>
        </div>
        {isMaterialOpen && (
          <div className="filter-list scrollable-list">
            {frameMaterials.map((material) => (
              <label key={material}>
                <input
                  type="checkbox"
                  checked={location.pathname.includes(formatPath(material))}
                  onChange={() => handleFilterChange(material)}
                />{" "}
                {material}
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;