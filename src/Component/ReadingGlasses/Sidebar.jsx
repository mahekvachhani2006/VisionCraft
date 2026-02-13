import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Formats strings like "Full Rim (4)" into "full-rim"
    const formatPath = (name) => {
        return name.split(' (')[0].toLowerCase().replace(/\s+/g, '-');
    };

    const handleFilterChange = (name) => {
        const path = formatPath(name);
        const segments = location.pathname.split('/');
        const section = segments[1] || "reading-glasses";

        if (location.pathname.toLowerCase().includes(path.toLowerCase())) {
            navigate(`/${section}/men`);
        } else {
            navigate(`/${section}/${path}`);
        }
    };

    // State for toggling sections
    const [openSections, setOpenSections] = useState({
        type: true, shape: true, brand: true, price: true,
        color: true, gender: true, size: true, material: true
    });

    const toggle = (section) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    // Your Specific Data
    const frameTypes = ["Full Rim (4)"];
    const frameShapes = ["Rectangle (4)"];
    const brands = ["Eyeclic (4)"];
    const frameColors = ["Matte Black (1)", "Glossy Black (1)", "Combo (2)"];
    const genders = ["Men (4)", "Women (4)", "Unisex (4)"];
    const frameSizes = ["Medium (4)"];
    const frameMaterials = ["TR90 (4)"];

    return (
        <aside className="eg-sidebar">
            {/* 1. Frame Type */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('type')}>
                    <h3>Frame Type</h3>
                </div>
                {openSections.type && frameTypes.map((type) => (
                    <label key={type}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(type))}
                            onChange={() => handleFilterChange(type)}
                        /> {type}
                    </label>
                ))}
            </div>

            {/* 2. Frame Shape */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('shape')}>
                    <h3>Frame Shape</h3>
                </div>
                {openSections.shape && frameShapes.map((shape) => (
                    <label key={shape}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(shape))}
                            onChange={() => handleFilterChange(shape)}
                        /> {shape}
                    </label>
                ))}
            </div>

            {/* 3. Brand */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('brand')}>
                    <h3>Brand</h3>
                </div>
                {openSections.brand && brands.map((brand) => (
                    <label key={brand}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(brand))}
                            onChange={() => handleFilterChange(brand)}
                        /> {brand}
                    </label>
                ))}
            </div>

            {/* 4. Price */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('price')}>
                    <h3>Price</h3>
                </div>
                {openSections.price && (
                    <div className="filter-list">
                        <label><input type="checkbox" onChange={() => handleFilterChange("price-0-1000")} /> ₹0 - ₹1000 (4)</label>
                        <label><input type="checkbox" disabled /> ₹1000 - ₹2000 (0)</label>
                        <label><input type="checkbox" disabled /> ₹2000 - ₹5000 (0)</label>
                        <label><input type="checkbox" disabled /> ₹5000 - ₹10000 (0)</label>
                        <label><input type="checkbox" disabled /> Above ₹10000 (0)</label>
                    </div>
                )}
            </div>

            {/* 5. Frame Color */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('color')}>
                    <h3>Frame Color</h3>
                </div>
                {openSections.color && frameColors.map((color) => (
                    <label key={color}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(color))}
                            onChange={() => handleFilterChange(color)}
                        /> {color}
                    </label>
                ))}
            </div>

            {/* 6. Gender */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('gender')}>
                    <h3>Gender</h3>
                </div>
                {openSections.gender && genders.map((gender) => (
                    <label key={gender}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(gender))}
                            onChange={() => handleFilterChange(gender)}
                        /> {gender}
                    </label>
                ))}
            </div>

            {/* 7. Frame Size */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('size')}>
                    <h3>Frame Size</h3>
                </div>
                {openSections.size && frameSizes.map((size) => (
                    <label key={size}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(size))}
                            onChange={() => handleFilterChange(size)}
                        /> {size}
                    </label>
                ))}
            </div>

            {/* 8. Frame Material */}
            <div className="filter-group">
                <div className="filter-header" onClick={() => toggle('material')}>
                    <h3>Frame Material</h3>
                </div>
                {openSections.material && frameMaterials.map((mat) => (
                    <label key={mat}>
                        <input
                            type="checkbox"
                            checked={location.pathname.includes(formatPath(mat))}
                            onChange={() => handleFilterChange(mat)}
                        /> {mat}
                    </label>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;