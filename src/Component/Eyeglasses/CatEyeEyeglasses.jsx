import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar"; 
import { Link } from "react-router-dom";

// Images Import
import CatEye1 from "../../Images/Eyeglasses/CatEye1.png";
import CatEye2 from "../../Images/Eyeglasses/CatEye2.png";
import CatEye3 from "../../Images/Eyeglasses/CatEye3.png";
import CatEye4 from "../../Images/Eyeglasses/CatEye4.png";
import CatEye5 from "../../Images/Eyeglasses/CatEye5.png";
import CatEye6 from "../../Images/Eyeglasses/CatEye6.png";
import CatEye7 from "../../Images/Eyeglasses/CatEye7.png";
import CatEye8 from "../../Images/Eyeglasses/CatEye8.png";
import CatEye9 from "../../Images/Eyeglasses/CatEye9.png";
import CatEye10 from "../../Images/Eyeglasses/CatEye10.png";
import CatEye11 from "../../Images/Eyeglasses/CatEye11.png";
import CatEye12 from "../../Images/Eyeglasses/CatEye12.png";
import CatEye13 from "../../Images/Eyeglasses/CatEye13.png";
import CatEye14 from "../../Images/Eyeglasses/CatEye14.png";
import CatEye15 from "../../Images/Eyeglasses/CatEye15.png";
import CatEye16 from "../../Images/Eyeglasses/CatEye16.png";
import CatEye17 from "../../Images/Eyeglasses/CatEye17.png";
import CatEye18 from "../../Images/Eyeglasses/CatEye18.png";
import CatEye19 from "../../Images/Eyeglasses/CatEye19.png";
import CatEye20 from "../../Images/Eyeglasses/CatEye20.png";
import CatEye21 from "../../Images/Eyeglasses/CatEye21.png";
import CatEye22 from "../../Images/Eyeglasses/CatEye22.png";
import CatEye23 from "../../Images/Eyeglasses/CatEye23.png";
import CatEye24 from "../../Images/Eyeglasses/CatEye24.png";
import CatEye25 from "../../Images/Eyeglasses/CatEye25.png";
import CatEye26 from "../../Images/Eyeglasses/CatEye26.png";
import CatEye27 from "../../Images/Eyeglasses/CatEye27.png";
import CatEye28 from "../../Images/Eyeglasses/CatEye28.png";
import CatEye29 from "../../Images/Eyeglasses/CatEye29.png";
import CatEye30 from "../../Images/Eyeglasses/CatEye30.png";
import CatEye31 from "../../Images/Eyeglasses/CatEye31.png";
import CatEye32 from "../../Images/Eyeglasses/CatEye32.png";

const CatEyeEyeglasses = () => {
    // 32 Products Array
    const products = [
        { id: 1, img: CatEye1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: CatEye2, name: 'Calvin Klein 21139TLBI', price: '10,590', oldPrice: '11,790', rating: '4.4', disc: '10% OFF' },
        { id: 3, img: CatEye3, name: 'Calvin Klein 2152I', price: '8,590', oldPrice: '7,090', rating: '4.2', disc: '10% OFF' },
        { id: 4, img: CatEye4, name: 'Calvin Klein 22508', price: '8,590', oldPrice: '9,590', rating: '4.0', disc: '10% OFF' },
        { id: 5, img: CatEye5, name: 'Calvin Klein 22564LBI', price: '7,490', oldPrice: '8,290', rating: '4.4', disc: '10% OFF' },
        { id: 6, img: CatEye6, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,290', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: CatEye7, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 8, img: CatEye8, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 9, img: CatEye9, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 10, img: CatEye10, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 11, img: CatEye11, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 12, img: CatEye12, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 13, img: CatEye13, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 14, img: CatEye14, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 15, img: CatEye15, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 16, img: CatEye16, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 17, img: CatEye17, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 18, img: CatEye18, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 19, img: CatEye19, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 20, img: CatEye20, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 21, img: CatEye21, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 22, img: CatEye22, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 23, img: CatEye23, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 24, img: CatEye24, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 25, img: CatEye25, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 26, img: CatEye26, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 27, img: CatEye27, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 28, img: CatEye28, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 29, img: CatEye29, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 30, img: CatEye30, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 31, img: CatEye31, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
        { id: 32, img: CatEye32, name: 'Calvin Klein 22565LBI', price: '7,390', oldPrice: '8,250', rating: '4.8', disc: '10% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">CatEye Glasses</span>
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
                            <span className="gender-label">FRAME SHAPE : :</span>
                            <div className="filter-tag">
                                Cat Eye <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            /* --- FIX: આખા કાર્ડને Link થી રેપ કર્યું છે --- */
                            <Link to={`/product/cateye/${item.id}`} key={item.id} className="eg-card-link">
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

export default CatEyeEyeglasses;