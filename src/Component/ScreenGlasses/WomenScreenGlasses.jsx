import React from "react";
import "./MenScreenGlasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";

// Images Import
import women1 from "../../Images/ScreenGlasses/women1.png";
import women2 from "../../Images/ScreenGlasses/women2.png";
import women3 from "../../Images/ScreenGlasses/women3.png";
import women4 from "../../Images/ScreenGlasses/women4.png";
import women5 from "../../Images/ScreenGlasses/women5.png";
import women6 from "../../Images/ScreenGlasses/women6.png";
import women7 from "../../Images/ScreenGlasses/women7.png";
import women8 from "../../Images/ScreenGlasses/women8.png";
import women9 from "../../Images/ScreenGlasses/women9.png";
import women10 from "../../Images/ScreenGlasses/women10.png";


const WomenScreenGlasses = () => {
    const products = [
        { id: 1, img: women1, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: women2, name: 'Calvin Klein 21139TLBI', price: '₹10,590', oldPrice: '₹11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: women3, name: 'Calvin Klein 2152I', price: '₹8,590', oldPrice: '₹9,590', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: women4, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: women5, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },
        { id: 6, img: women6, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },
        { id: 7, img: women7, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },
        { id: 8, img: women8, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },
        { id: 9, img: women9, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },
        { id: 10, img: women10, name: 'Calvin Klein 22508', price: '₹8,590', oldPrice: '₹9,590', rating: '4.0', disc: '10% OFF' },

    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">ScreenGlasses</span>            </div>

            <div className="eg-content-wrapper">
                <Sidebar />

                <main className="eg-main">
                    <div className="eg-listing-bar">
                        {/* Upper row: Count and Sort */}
                        <div className="bar-top">
                            <span className="product-count">{products.length} products out of 538</span>
                            <select className="sort-dropdown">
                                <option>Default</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        {/* Lower row: Active filters (Exactly like Image 2) */}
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
                            <div className="eg-card" key={item.id}>
                                <div className="wishlist-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                    </svg>
                                </div>

                                <div className="image-container">
                                    <img src={item.img} alt={item.name} />
                                    {/* Rating Tag: Floating on Image 2 style */}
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

export default WomenScreenGlasses;