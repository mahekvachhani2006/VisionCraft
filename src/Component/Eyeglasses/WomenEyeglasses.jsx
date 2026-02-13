import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";
import { Link, useNavigate } from "react-router-dom";

// Images Import
import women1 from "../../Images/Eyeglasses/women1.png";
import women2 from "../../Images/Eyeglasses/women2.png";
import women3 from "../../Images/Eyeglasses/women3.png";
import women4 from "../../Images/Eyeglasses/women4.png";
import women5 from "../../Images/Eyeglasses/women5.png";
import women6 from "../../Images/Eyeglasses/women6.png";
import women7 from "../../Images/Eyeglasses/women7.png";
import women8 from "../../Images/Eyeglasses/women8.png";
import women9 from "../../Images/Eyeglasses/women9.png";
import women10 from "../../Images/Eyeglasses/women10.png";
import women11 from "../../Images/Eyeglasses/women11.png";
import women12 from "../../Images/Eyeglasses/women12.png";
import women13 from "../../Images/Eyeglasses/women13.png";
import women14 from "../../Images/Eyeglasses/women14.png";
import women15 from "../../Images/Eyeglasses/women15.png";
import women16 from "../../Images/Eyeglasses/women16.png";

const WomenEyeglasses = () => {
    const navigate = useNavigate();

    const products = [
        { id: 1, img: women1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: women2, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: women3, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '9,590', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: women4, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: women5, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 6, img: women6, name: 'Calvin Klein 22565LBI', price: '7,490', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: women7, name: 'Calvin Klein 22620', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: women8, name: 'Calvin Klein 22615', price: '7,390', oldPrice: '8,258', rating: '4.4', disc: '10% OFF' },
        { id: 9, img: women9, name: 'Calvin Klein 22615', price: '7,490', oldPrice: '8,390', rating: '4.4', disc: '11% OFF' },
        { id: 10, img: women10, name: 'Calvin Klein 22615', price: '8,290', oldPrice: '9,190', rating: '4.4', disc: '10% OFF' },
        { id: 11, img: women11, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 12, img: women12, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 13, img: women13, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '9,590', rating: '4.2', disc: '10% OFF' },
        { id: 14, img: women14, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 15, img: women15, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 16, img: women16, name: 'Calvin Klein 22565LBI', price: '7,490', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">EyeGlasses</span>
            </div>

            <div className="eg-content-wrapper">
                <Sidebar />

                <main className="eg-main">
                    <div className="eg-listing-bar">
                        <div className="bar-top">
                            <span className="product-count">{products.length} products out of 538</span>
                            <select className="sort-dropdown">
                                <option>Default</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        <div className="active-filters-row">
                            <span className="gender-label">GENDER :</span>
                            <div className="filter-tag">
                                Women <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            <div 
                                className="eg-card" 
                                key={item.id} 
                                onClick={() => navigate(`/product/women/${item.id}`)}
                                style={{ cursor: "pointer" }}
                            >
                                <div className="wishlist-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                    </svg>
                                </div>

                                <div className="image-container">
                                    <img src={item.img} alt={item.name} />
                                    <div className="rating-tag">
                                        {item.rating} <span className="star">★</span> <span className="count">5</span>
                                    </div>
                                </div>

                                <div className="card-details">
                                    <h4>{item.name}</h4>
                                    <div className="price-info">
                                        <span className="new-price">₹{item.price}</span>
                                        <span className="old-price">₹{item.oldPrice}</span>
                                        <span className="discount">({item.disc})</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default WomenEyeglasses;