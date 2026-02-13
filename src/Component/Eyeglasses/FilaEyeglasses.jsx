import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";

// Images Import
import Fila1 from "../../Images/Eyeglasses/Fila1.png";
import Fila2 from "../../Images/Eyeglasses/Fila2.png";
import Fila3 from "../../Images/Eyeglasses/Fila3.png";
import Fila4 from "../../Images/Eyeglasses/Fila4.png";
import Fila5 from "../../Images/Eyeglasses/Fila5.png";
import Fila6 from "../../Images/Eyeglasses/Fila6.png";
import Fila7 from "../../Images/Eyeglasses/Fila7.png";
import Fila8 from "../../Images/Eyeglasses/Fila8.png";
import Fila9 from "../../Images/Eyeglasses/Fila9.png";
import Fila10 from "../../Images/Eyeglasses/Fila10.png";
import Fila11 from "../../Images/Eyeglasses/Fila11.png";
import Fila12 from "../../Images/Eyeglasses/Fila12.png";
import Fila13 from "../../Images/Eyeglasses/Fila13.png";
import Fila14 from "../../Images/Eyeglasses/Fila14.png";
import Fila15 from "../../Images/Eyeglasses/Fila15.png";
import Fila16 from "../../Images/Eyeglasses/Fila16.png";

const FilaEyeglasses = () => {
    const products = [
        { id: 1, img: Fila1, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: Fila2, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 3, img: Fila3, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 4, img: Fila4, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 5, img: Fila5, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 6, img: Fila6, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: Fila7, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 8, img: Fila8, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 9, img: Fila9, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 10, img: Fila10, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 11, img: Fila11, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 12, img: Fila12, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 13, img: Fila13, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 14, img: Fila14, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 15, img: Fila15, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 16, img: Fila16, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },

    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <span className="home-link">Home</span> / <span className="current-page">Eyeglasses</span>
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
                            <span className="gender-label">FRAME TYPE :</span>
                            <div className="filter-tag">
                               Fila <span className="close-x">×</span>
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

export default FilaEyeglasses;