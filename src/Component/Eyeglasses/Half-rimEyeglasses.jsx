import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar"; 
import { Link } from "react-router-dom";

// Images Import
import halfrim1 from "../../Images/Eyeglasses/halfrim1.png";
import halfrim2 from "../../Images/Eyeglasses/halfrim2.png";
import halfrim3 from "../../Images/Eyeglasses/halfrim3.png";
import halfrim4 from "../../Images/Eyeglasses/halfrim4.png";
import halfrim5 from "../../Images/Eyeglasses/halfrim5.png";
import halfrim6 from "../../Images/Eyeglasses/halfrim6.png";
import halfrim7 from "../../Images/Eyeglasses/halfrim7.png";
import halfrim8 from "../../Images/Eyeglasses/halfrim8.png";
import halfrim9 from "../../Images/Eyeglasses/halfrim9.png";
import halfrim10 from "../../Images/Eyeglasses/halfrim10.png";
import halfrim11 from "../../Images/Eyeglasses/halfrim1.png";
import halfrim12 from "../../Images/Eyeglasses/halfrim2.png";
import halfrim13 from "../../Images/Eyeglasses/halfrim3.png";
import halfrim14 from "../../Images/Eyeglasses/halfrim4.png";
import halfrim15 from "../../Images/Eyeglasses/halfrim5.png";
import halfrim16 from "../../Images/Eyeglasses/halfrim6.png";

const HafRimEyeglasses = () => {
    const products = [
        { id: 1, img: halfrim1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: halfrim2, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: halfrim3, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: halfrim4, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: halfrim5, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 6, img: halfrim6, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: halfrim7, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: halfrim8, name: 'Calvin Klein 22615', price: '7,490', oldPrice: '8,390', rating: '4.4', disc: '11% OFF' },
        { id: 9, img: halfrim9, name: 'Calvin Klein 22620', price: '7,490', oldPrice: '8,390', rating: '3.6', disc: '20% OFF' },
        { id: 10, img: halfrim10, name: 'Calvin Klein 23119LBI', price: '8,790', oldPrice: '9,790', rating: '4.2', disc: '10% OFF' },
        { id: 11, img: halfrim11, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 12, img: halfrim12, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 13, img: halfrim13, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 14, img: halfrim14, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 15, img: halfrim15, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 16, img: halfrim16, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Half Rim Eyeglasses</span>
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
                            <span className="gender-label">FRAME TYPE :</span>
                            <div className="filter-tag">
                                Half Rim <span className="close-x">×</span>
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

                                {/* Clickable Link to Detail Page */}
                                <Link to={`/product/halfrim/${item.id}`} className="product-link">
                                    <div className="image-container">
                                        <img src={item.img} alt={item.name} />
                                        <div className="rating-tag">
                                            {item.rating} <span className="star">★</span> <span className="count">5</span>
                                        </div>
                                    </div>
                                </Link>

                                <div className="card-details">
                                    <Link to={`/product/halfrim/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <h4>{item.name}</h4>
                                    </Link>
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

export default HafRimEyeglasses;