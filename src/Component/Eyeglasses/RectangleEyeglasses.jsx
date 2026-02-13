import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom"; // Link ઇમ્પોર્ટ કર્યું

// Images Import
import Rectangle1 from "../../Images/Eyeglasses/Rectangle1.png";
import Rectangle2 from "../../Images/Eyeglasses/Rectangle2.png";
import Rectangle3 from "../../Images/Eyeglasses/Rectangle3.png";
import Rectangle4 from "../../Images/Eyeglasses/Rectangle4.png";
import Rectangle5 from "../../Images/Eyeglasses/Rectangle5.png";
import Rectangle6 from "../../Images/Eyeglasses/Rectangle6.png";
import Rectangle7 from "../../Images/Eyeglasses/Rectangle7.png";
import Rectangle8 from "../../Images/Eyeglasses/Rectangle8.png";
import Rectangle9 from "../../Images/Eyeglasses/Rectangle9.png";
import Rectangle10 from "../../Images/Eyeglasses/Rectangle10.png";

const RectangleEyeglasses = () => {
    const products = [
        { id: 1, img: Rectangle1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: Rectangle2, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 3, img: Rectangle3, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 4, img: Rectangle4, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 5, img: Rectangle5, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 6, img: Rectangle6, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: Rectangle7, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 8, img: Rectangle8, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 9, img: Rectangle9, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 10, img: Rectangle10, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Rectangle Eyeglasses</span>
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
                                Rectangle <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            /* આખા કાર્ડને લિંકથી કવર કર્યું છે જે RectangleProductDetail પર લઇ જશે */
                            <Link 
                                to={`/product/rectangle/${item.id}`} 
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

export default RectangleEyeglasses;