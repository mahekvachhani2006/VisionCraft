import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar"; 
import { Link } from "react-router-dom";

// Images Import
import Aviator1 from "../../Images/Eyeglasses/Aviator1.png";
import Aviator2 from "../../Images/Eyeglasses/Aviator2.png";
import Aviator3 from "../../Images/Eyeglasses/Aviator3.png";
import Aviator4 from "../../Images/Eyeglasses/Aviator4.png";
import Aviator5 from "../../Images/Eyeglasses/Aviator5.png";
import Aviator6 from "../../Images/Eyeglasses/Aviator6.png";
import Aviator7 from "../../Images/Eyeglasses/Aviator7.png";

const AviatorEyeglasses = () => {
    const products = [
        { id: 1, img: Aviator1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: Aviator2, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: Aviator3, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: Aviator4, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: Aviator5, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 6, img: Aviator6, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: Aviator7, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Aviator Eyeglasses</span>
            </div>

            <div className="eg-content-wrapper">
                <Sidebar /> 

                <main className="eg-main">
                    <div className="eg-listing-bar">
                        <div className="bar-top">
                            <span className="product-count">{products.length} products found</span>
                            <select className="sort-dropdown">
                                <option>Default</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>
                        
                        <div className="active-filters-row">
                            <span className="gender-label">FRAME SHAPE :</span>
                            <div className="filter-tag">
                                Aviator <span className="close-x">×</span>
                            </div>
                            <p className="filter-info">Showing all {products.length} products</p>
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

                                {/* Link to Detail Page - Image and Name click par work karshe */}
                                <Link to={`/product/aviator/${item.id}`} className="product-card-link" style={{ textDecoration: 'none', color: 'inherit' }}>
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
                                </Link>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AviatorEyeglasses;