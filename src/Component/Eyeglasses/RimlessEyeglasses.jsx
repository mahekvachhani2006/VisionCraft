import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar"; 
import { Link } from "react-router-dom";

// Images Import
import Rimless1 from "../../Images/Eyeglasses/Rimless1.png";
import Rimless2 from "../../Images/Eyeglasses/Rimless2.png";
import Rimless3 from "../../Images/Eyeglasses/Rimless3.png";
import Rimless4 from "../../Images/Eyeglasses/Rimless4.png";
import Rimless5 from "../../Images/Eyeglasses/Rimless5.png";
import Rimless6 from "../../Images/Eyeglasses/Rimless6.png";
import Rimless7 from "../../Images/Eyeglasses/Rimless7.png";
import Rimless8 from "../../Images/Eyeglasses/Rimless8.png";
import Rimless9 from "../../Images/Eyeglasses/Rimless9.png";
import Rimless10 from "../../Images/Eyeglasses/Rimless10.png";
import Rimless11 from "../../Images/Eyeglasses/Rimless11.png";
import Rimless12 from "../../Images/Eyeglasses/Rimless12.png";
import Rimless13 from "../../Images/Eyeglasses/Rimless13.png";
import Rimless14 from "../../Images/Eyeglasses/Rimless14.png";
import Rimless15 from "../../Images/Eyeglasses/Rimless15.png";
import Rimless16 from "../../Images/Eyeglasses/Rimless16.png";

const RimlessEyeglasses = () => {
    const products = [
        { id: 1, img: Rimless1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: Rimless2, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: Rimless3, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: Rimless4, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: Rimless5, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 6, img: Rimless6, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: Rimless7, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: Rimless8, name: 'Calvin Klein 22615', price: '7,490', oldPrice: '8,390', rating: '4.4', disc: '11% OFF' },
        { id: 9, img: Rimless9, name: 'Calvin Klein 22620', price: '7,490', oldPrice: '8,390', rating: '3.6', disc: '20% OFF' },
        { id: 10, img: Rimless10, name: 'Calvin Klein 23119LBI', price: '8,790', oldPrice: '9,790', rating: '4.2', disc: '10% OFF' },
        { id: 11, img: Rimless11, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 12, img: Rimless12, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 13, img: Rimless13, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 14, img: Rimless14, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 15, img: Rimless15, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 16, img: Rimless16, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">EyeGlasses</span>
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
                                Rimless <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            /* Link wrapping the entire card for click functionality */
                            <Link 
                                to={`/product/rimless/${item.id}`} 
                                key={item.id} 
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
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
                                            {/* Note: item.price already has ₹ in your array, so removed extra symbol */}
                                            <span className="new-price">{item.price}</span>
                                            <span className="old-price">{item.oldPrice}</span>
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

export default RimlessEyeglasses;