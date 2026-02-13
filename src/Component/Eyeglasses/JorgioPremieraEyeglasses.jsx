import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";

// Images Import
import JorgioPremiera1 from "../../Images/Eyeglasses/JorgioPremiera1.png";
import JorgioPremiera2 from "../../Images/Eyeglasses/JorgioPremiera2.png";
import JorgioPremiera3 from "../../Images/Eyeglasses/JorgioPremiera3.png";
import JorgioPremiera4 from "../../Images/Eyeglasses/JorgioPremiera4.png";
import JorgioPremiera5 from "../../Images/Eyeglasses/JorgioPremiera5.png";
import JorgioPremiera6 from "../../Images/Eyeglasses/JorgioPremiera6.png";
import JorgioPremiera7 from "../../Images/Eyeglasses/JorgioPremiera7.png";
import JorgioPremiera8 from "../../Images/Eyeglasses/JorgioPremiera8.png";
import JorgioPremiera9 from "../../Images/Eyeglasses/JorgioPremiera9.png";
import JorgioPremiera10 from "../../Images/Eyeglasses/JorgioPremiera10.png";



const JorgioPremieraEyeglasses = () => {
    const products = [
        { id: 1, img: JorgioPremiera1, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: JorgioPremiera2, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 3, img: JorgioPremiera3, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 4, img: JorgioPremiera4, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 5, img: JorgioPremiera5, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 6, img: JorgioPremiera6, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: JorgioPremiera7, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 8, img: JorgioPremiera8, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 9, img: JorgioPremiera9, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 10,img: JorgioPremiera10, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        
        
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
                              Jorgio Premiera <span className="close-x">×</span>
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

export default JorgioPremieraEyeglasses;