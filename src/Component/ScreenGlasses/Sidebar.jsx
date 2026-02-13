import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const formatPath = (name) => {
        return name.split(' (')[0].toLowerCase().replace(/\s+/g, '-');
    };

   const handleFilterChange = (name) => {
        const path = formatPath(name);

        const segments = location.pathname.split('/');
        const section = segments[1] || "screen-glasses"; 

        if (location.pathname.toLowerCase().includes(path.toLowerCase())) {
            navigate(`/${section}/men`);
        } else {
            navigate(`/${section}/${path}`);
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

    const frameShapes = ["Aviator (7)", "Round (10)", "Oval (19)", "Square (248)", "Rectangle (184)", "Geometric (21)", "Cat-Eye (9)", "Wayfarer (28)", "Clubmaster (1)", "Navigator (10)", "Oversized (1)"];
    const brands = ["Eyeclic (97)", "Fila (16)", "Carrera (11)", "Calvin Klein (22)", "Globus (80)", "Vogue (8)", "Police (21)", "Ray-Ban (13)", "Tommy Hilfiger (27)", "Royal-Enfield (17)"];
    const frameColors = ["Black (165)", "White (1)", "Dark Blue (8)", "Navy Blue (5)", "Sky Blue (1)", "Brown (26)", "Purple (4)", "Golden (8)", "Matte Black (28)", "Gray (27)", "Transparent (6)", "Combo (43)"];
    const frameMaterials = ["Plastic (78)", "Metal (63)", "Acetate (135)", "Ultem (24)", "TR90 (97)", "Titanium (26)", "Metal + Acetate (36)", "Injected (4)", "Plastic + Metal (67)", "Polyamide (4)", "Nylon (1)", "Gold (2)"];
    const frameSizes = ["Small (8)", "Medium (299)", "Large (225)", "Extra Large (6)"];
    const genders = ["Men (538)", "Women (541)", "Kids (54)", "Unisex (510)"];

    return (
        <aside className="eg-sidebar">
            {/* 1. Frame Type */}
            <div className="filter-group">
                <h3>Frame Type</h3>
                {["full-rim", "rimless", "half-rim"].map((type) => (
                    <label key={type}>
                        <input 
                            type="checkbox" 
                            checked={location.pathname.includes(type)} 
                            onChange={() => handleFilterChange(type)} 
                        /> 
                        {type.replace("-", " ").toUpperCase()}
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
                        {frameShapes.map((shape, index) => (
                            <label key={index}>
                                <input 
                                    type="checkbox" 
                                    checked={location.pathname.includes(formatPath(shape))}
                                    onChange={() => handleFilterChange(shape)}
                                /> {shape}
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
                        {brands.map((brand, index) => (
                            <label key={index}>
                                <input 
                                    type="checkbox" 
                                    checked={location.pathname.includes(formatPath(brand))}
                                    onChange={() => handleFilterChange(brand)}
                                /> {brand}
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* 4. Price (Static as per your need) */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => setIsPriceOpen(!isPriceOpen)}>
                    <h3>Price</h3>
                    <span className={`toggle-icon ${isPriceOpen ? "up" : "down"}`}>⌃</span>
                </div>
                {isPriceOpen && (
                    <div className="filter-list">
                        <label><input type="checkbox" onChange={() => handleFilterChange("price-0-1000")} checked={location.pathname.includes("price-0-1000")} /> ₹0 - ₹1000 (84)</label>
                        <label><input type="checkbox" onChange={() => handleFilterChange("price-1000-2000")} checked={location.pathname.includes("price-1000-2000")} /> ₹1000 - ₹2000 (134)</label>
                        <label><input type="checkbox" onChange={() => handleFilterChange("price-above-5000")} checked={location.pathname.includes("price-above-5000")} /> Above ₹5000 (147)</label>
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
                        {frameColors.map((color, index) => (
                            <label key={index}>
                                <input 
                                    type="checkbox" 
                                    checked={location.pathname.includes(formatPath(color))}
                                    onChange={() => handleFilterChange(color)}
                                /> {color}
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
                        {genders.map((gender, index) => (
                            <label key={index}>
                                <input 
                                    type="checkbox" 
                                    checked={location.pathname.includes(formatPath(gender))}
                                    onChange={() => handleFilterChange(gender)}
                                /> {gender}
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
                        {frameSizes.map((size, index) => (
                            <label key={index}>
                                <input 
                                    type="checkbox" 
                                    checked={location.pathname.includes(formatPath(size))}
                                    onChange={() => handleFilterChange(size)}
                                /> {size}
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
                        {frameMaterials.map((mat, index) => (
                            <label key={index}>
                                <input 
                                    type="checkbox" 
                                    checked={location.pathname.includes(formatPath(mat))}
                                    onChange={() => handleFilterChange(mat)}
                                /> {mat}
                            </label>
                        ))}
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;