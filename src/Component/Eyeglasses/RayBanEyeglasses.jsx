import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";

// Images Import
import RayBan1 from "../../Images/Eyeglasses/RayBan1.png";
import RayBan2 from "../../Images/Eyeglasses/RayBan2.png";
import RayBan3 from "../../Images/Eyeglasses/RayBan3.png";
import RayBan4 from "../../Images/Eyeglasses/RayBan4.png";
import RayBan5 from "../../Images/Eyeglasses/RayBan5.png";
import RayBan6 from "../../Images/Eyeglasses/RayBan6.png";
import RayBan7 from "../../Images/Eyeglasses/RayBan7.png";
import RayBan8 from "../../Images/Eyeglasses/RayBan8.png";
import RayBan9 from "../../Images/Eyeglasses/RayBan9.png";
import RayBan10 from "../../Images/Eyeglasses/RayBan10.png";


const RayBanEyeglasses = () => {
    const products = [
        { id: 1, img: RayBan1, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: RayBan2, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 3, img: RayBan3, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 4, img: RayBan4, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 5, img: RayBan5, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 6, img: RayBan6, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: RayBan7, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 8, img: RayBan8, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 9, img: RayBan9, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },
        { id: 10, img: RayBan10, name: 'Calvin Klein 20530', price: '₹8,490', oldPrice: '₹9,490', rating: '4.8', disc: '11% OFF' },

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
                               RayBan <span className="close-x">×</span>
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

export default RayBanEyeglasses;