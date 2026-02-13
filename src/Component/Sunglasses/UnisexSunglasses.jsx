import React from "react";
import "./MenSunglasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";

import unisex1 from "../../Images/Sunglasses/unisex1.png";
import unisex2 from "../../Images/Sunglasses/unisex2.png";
import unisex3 from "../../Images/Sunglasses/unisex3.png";
import unisex4 from "../../Images/Sunglasses/unisex4.png";
import unisex5 from "../../Images/Sunglasses/unisex5.png";
import unisex6 from "../../Images/Sunglasses/unisex6.png";
import unisex7 from "../../Images/Sunglasses/unisex7.png";
import unisex8 from "../../Images/Sunglasses/unisex8.png";
import unisex9 from "../../Images/Sunglasses/unisex9.png";
import unisex10 from "../../Images/Sunglasses/unisex10.png";

const UnisexSunglasses = () => {
    const products = [
        { id: 1, img: unisex1, name: 'Carrera 2051T', price: '₹5,690', oldPrice: '₹6,400', rating: '4.6', disc: '11% OFF' },
        { id: 2, img: unisex2, name: 'Esprit 33486', price: '₹6,290', oldPrice: '₹6,990', rating: '4.6', disc: '10% OFF' },
        { id: 3, img: unisex3, name: 'Esprit 33500', price: '₹6,290', oldPrice: '₹7,090', rating: '4.0', disc: '11% OFF' },
        { id: 4, img: unisex4, name: 'Esprit 33506', price: '₹6,290', oldPrice: '₹7,090', rating: '4.6', disc: '11% OFF' },
        { id: 5, img: unisex5, name: 'Globus 30666', price: '₹1,290', oldPrice: '₹1,590', rating: '4.6', disc: '19% OFF' },
        { id: 6, img: unisex6, name: 'Idee Y592', price: '₹1,490', oldPrice: '₹1,780', rating: '3.8', disc: '16% OFF' },
        { id: 7, img: unisex7, name: 'Idee Y625', price: '₹1,190', oldPrice: '₹1,390', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: unisex8, name: 'Idee Y625', price: '₹1,190', oldPrice: '₹1,350', rating: '4.0', disc: '12% OFF' },
        { id: 9, img: unisex9, name: 'Idee Y636', price: '₹1,190', oldPrice: '₹1,490', rating: '3.6', disc: '20% OFF' },
        { id: 10, img: unisex10, name: 'Intense-Focus Light Kid 2', price: '₹1,590', oldPrice: '₹1,920', rating: '3.7', disc: '17% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
<Link to="/" className="home-link">Home</Link> / <span className="current-page">Sunglasses</span>           
 </div>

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
                                Unisex <span className="close-x">×</span>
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

export default UnisexSunglasses;