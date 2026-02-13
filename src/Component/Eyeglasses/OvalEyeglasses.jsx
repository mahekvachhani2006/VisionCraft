import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom"; // Link ઇમ્પોર્ટ કર્યું

// Images Import
import Oval1 from "../../Images/Eyeglasses/Oval1.png";
import Oval2 from "../../Images/Eyeglasses/Oval2.png";
import Oval3 from "../../Images/Eyeglasses/Oval3.png";
import Oval4 from "../../Images/Eyeglasses/Oval4.png";
import Oval5 from "../../Images/Eyeglasses/Oval5.png";
import Oval6 from "../../Images/Eyeglasses/Oval6.png";
import Oval7 from "../../Images/Eyeglasses/Oval7.png";
import Oval8 from "../../Images/Eyeglasses/Oval8.png";
import Oval9 from "../../Images/Eyeglasses/Oval9.png";
import Oval10 from "../../Images/Eyeglasses/Oval10.png";

const OvalEyeglasses = () => {
    const products = [
        { id: 1, img: Oval1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: Oval2, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 3, img: Oval3, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 4, img: Oval4, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 5, img: Oval5, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 6, img: Oval6, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: Oval7, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 8, img: Oval8, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 9, img: Oval9, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 10, img: Oval10, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Oval Eyeglasses</span>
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
                            <span className="gender-label">FRAME TYPE :</span>
                            <div className="filter-tag">
                                Oval <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            /* Card ને લિંક સાથે જોડ્યું - આ તમારી OvalProductDetail પેજ પર લઇ જશે */
                            <Link 
                                to={`/product/oval/${item.id}`} 
                                key={item.id} 
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                                <div className="eg-card">
                                    <div className="wishlist-icon" onClick={(e) => e.preventDefault()}>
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

export default OvalEyeglasses;