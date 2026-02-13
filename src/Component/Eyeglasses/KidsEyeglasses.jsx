import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";
import { Link, useNavigate } from "react-router-dom"; // useNavigate ઉમેર્યું

// Images Import
import kids1 from "../../Images/Eyeglasses/kids1.png";
import kids2 from "../../Images/Eyeglasses/kids2.png";
import kids3 from "../../Images/Eyeglasses/kids3.png";
import kids4 from "../../Images/Eyeglasses/kids4.png";
import kids5 from "../../Images/Eyeglasses/kids5.png";
import kids6 from "../../Images/Eyeglasses/kids6.png";
import kids7 from "../../Images/Eyeglasses/kids7.png";
import kids8 from "../../Images/Eyeglasses/kids8.png";
import kids9 from "../../Images/Eyeglasses/kids9.png";
import kids10 from "../../Images/Eyeglasses/kids10.png";
import kids11 from "../../Images/Eyeglasses/kids11.png";
import kids12 from "../../Images/Eyeglasses/kids12.png";
import kids13 from "../../Images/Eyeglasses/kids13.png";
import kids14 from "../../Images/Eyeglasses/kids14.png";
import kids15 from "../../Images/Eyeglasses/kids15.png";
import kids16 from "../../Images/Eyeglasses/kids16.png";

const KidsEyeglasses = () => {
    const navigate = useNavigate(); // Navigation માટે

    const products = [
        { id: 1, img: kids1, name: 'Carrera 2051T', price: '5,690', oldPrice: '6,400', rating: '4.6', disc: '11% OFF' },
        { id: 2, img: kids2, name: 'Esprit 33486', price: '6,290', oldPrice: '6,990', rating: '4.6', disc: '10% OFF' },
        { id: 3, img: kids3, name: 'Esprit 33500', price: '6,290', oldPrice: '7,090', rating: '4.0', disc: '11% OFF' },
        { id: 4, img: kids4, name: 'Esprit 33506', price: '6,290', oldPrice: '7,090', rating: '4.6', disc: '11% OFF' },
        { id: 5, img: kids5, name: 'Globus 30666', price: '1,290', oldPrice: '1,590', rating: '4.6', disc: '19% OFF' },
        { id: 6, img: kids6, name: 'Idee Y592', price: '1,490', oldPrice: '1,780', rating: '3.8', disc: '16% OFF' },
        { id: 7, img: kids7, name: 'Idee Y625', price: '1,190', oldPrice: '1,390', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: kids8, name: 'Idee Y625', price: '1,190', oldPrice: '1,350', rating: '4.0', disc: '12% OFF' },
        { id: 9, img: kids9, name: 'Idee Y636', price: '1,190', oldPrice: '1,490', rating: '3.6', disc: '20% OFF' },
        { id: 10, img: kids10, name: 'Intense-Focus Light Kid 2', price: '1,590', oldPrice: '1,920', rating: '3.7', disc: '17% OFF' },
        { id: 11, img: kids11, name: 'Carrera 2051T', price: '5,690', oldPrice: '6,400', rating: '4.6', disc: '11% OFF' },
        { id: 12, img: kids12, name: 'Esprit 33486', price: '6,290', oldPrice: '6,990', rating: '4.6', disc: '10% OFF' },
        { id: 13, img: kids13, name: 'Esprit 33500', price: '6,290', oldPrice: '7,090', rating: '4.0', disc: '11% OFF' },
        { id: 14, img: kids14, name: 'Esprit 33506', price: '6,290', oldPrice: '7,090', rating: '4.6', disc: '11% OFF' },
        { id: 15, img: kids15, name: 'Globus 30666', price: '1,290', oldPrice: '1,590', rating: '4.6', disc: '19% OFF' },
        { id: 16, img: kids16, name: 'Idee Y592', price: '1,490', oldPrice: '1,780', rating: '3.8', disc: '16% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Kids EyeGlasses</span>
            </div>

            <div className="eg-content-wrapper">
                <Sidebar />

                <main className="eg-main">
                    <div className="eg-listing-bar">
                        <div className="bar-top">
                            <span className="product-count">{products.length} products shown</span>
                            <select className="sort-dropdown">
                                <option>Default</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        <div className="active-filters-row">
                            <span className="gender-label">GENDER :</span>
                            <div className="filter-tag">
                                Kids <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            <div 
                                className="eg-card" 
                                key={item.id} 
                                onClick={() => navigate(`/product/kids/${item.id}`)} // ક્લિક કરવા પર નેવિગેટ થશે
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="wishlist-icon" onClick={(e) => e.stopPropagation()}>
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
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default KidsEyeglasses;