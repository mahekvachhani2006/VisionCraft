import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar"; 
import { Link } from "react-router-dom";

// Images Import
import fullrim1 from "../../Images/Eyeglasses/fullrim1.png";
import fullrim2 from "../../Images/Eyeglasses/fullrim2.png";
import fullrim3 from "../../Images/Eyeglasses/fullrim3.png";
import fullrim4 from "../../Images/Eyeglasses/fullrim4.png";
import fullrim5 from "../../Images/Eyeglasses/fullrim5.png";
import fullrim6 from "../../Images/Eyeglasses/fullrim6.png";
import fullrim7 from "../../Images/Eyeglasses/fullrim7.png";
import fullrim8 from "../../Images/Eyeglasses/fullrim8.png";
import fullrim9 from "../../Images/Eyeglasses/fullrim9.png";
import fullrim10 from "../../Images/Eyeglasses/fullrim10.png";
import fullrim11 from "../../Images/Eyeglasses/fullrim11.png";
import fullrim12 from "../../Images/Eyeglasses/fullrim12.png";
import fullrim13 from "../../Images/Eyeglasses/fullrim13.png";
import fullrim14 from "../../Images/Eyeglasses/fullrim14.png";
import fullrim15 from "../../Images/Eyeglasses/fullrim15.png";
import fullrim16 from "../../Images/Eyeglasses/fullrim16.png";

const FullRimEyeglasses = () => {
    const products = [
        { id: 1, img: fullrim1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: fullrim2, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: fullrim3, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: fullrim4, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: fullrim5, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 6, img: fullrim6, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: fullrim7, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: fullrim8, name: 'Calvin Klein 22615', price: '7,490', oldPrice: '8,390', rating: '4.4', disc: '11% OFF' },
        { id: 9, img: fullrim9, name: 'Calvin Klein 22620', price: '7,490', oldPrice: '8,390', rating: '3.6', disc: '20% OFF' },
        { id: 10, img: fullrim10, name: 'Calvin Klein 23119LBI', price: '8,790', oldPrice: '9,790', rating: '4.2', disc: '10% OFF' },
        { id: 11, img: fullrim11, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 12, img: fullrim12, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 13, img: fullrim13, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 14, img: fullrim14, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 15, img: fullrim15, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 16, img: fullrim16, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Full Rim Glasses</span>           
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
                                Full Rim <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            /* Link wrapping the entire card */
                            <Link to={`/product/full-rim/${item.id}`} key={item.id} className="eg-card-link" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="eg-card">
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
                            </Link>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default FullRimEyeglasses;