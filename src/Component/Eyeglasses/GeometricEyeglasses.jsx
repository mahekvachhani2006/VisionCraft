import React from "react";
import "./MenEyeglasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom"; // Link ઇમ્પોર્ટ કરવું જરૂરી છે

// Images Import
import Geometric1 from "../../Images/Eyeglasses/Geometric1.png";
import Geometric2 from "../../Images/Eyeglasses/Geometric2.png";
import Geometric3 from "../../Images/Eyeglasses/Geometric3.png";
import Geometric4 from "../../Images/Eyeglasses/Geometric4.png";
import Geometric5 from "../../Images/Eyeglasses/Geometric5.png";
import Geometric6 from "../../Images/Eyeglasses/Geometric6.png";
import Geometric7 from "../../Images/Eyeglasses/Geometric7.png";
import Geometric8 from "../../Images/Eyeglasses/Geometric8.png";
import Geometric9 from "../../Images/Eyeglasses/Geometric9.png";
import Geometric10 from "../../Images/Eyeglasses/Geometric10.png";
import Geometric11 from "../../Images/Eyeglasses/Geometric11.png";
import Geometric12 from "../../Images/Eyeglasses/Geometric12.png";
import Geometric13 from "../../Images/Eyeglasses/Geometric13.png";
import Geometric14 from "../../Images/Eyeglasses/Geometric14.png";
import Geometric15 from "../../Images/Eyeglasses/Geometric15.png";
import Geometric16 from "../../Images/Eyeglasses/Geometric16.png";
import Geometric17 from "../../Images/Eyeglasses/Geometric17.png";
import Geometric18 from "../../Images/Eyeglasses/Geometric18.png";
import Geometric19 from "../../Images/Eyeglasses/Geometric19.png";
import Geometric20 from "../../Images/Eyeglasses/Geometric20.png";
import Geometric21 from "../../Images/Eyeglasses/Geometric21.png";
import Geometric22 from "../../Images/Eyeglasses/Geometric22.png";

const GeometricEyeglasses = () => {
    const products = [
        { id: 1, img: Geometric1, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 2, img: Geometric2, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 3, img: Geometric3, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 4, img: Geometric4, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 5, img: Geometric5, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 6, img: Geometric6, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 7, img: Geometric7, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 8, img: Geometric8, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 9, img: Geometric9, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 10, img: Geometric10, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 11, img: Geometric11, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 12, img: Geometric12, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 13, img: Geometric13, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 14, img: Geometric14, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 15, img: Geometric15, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 16, img: Geometric16, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 17, img: Geometric17, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 18, img: Geometric18, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 19, img: Geometric19, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 20, img: Geometric20, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 21, img: Geometric21, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
        { id: 22, img: Geometric22, name: 'Calvin Klein 20530', price: '8,490', oldPrice: '9,490', rating: '4.8', disc: '11% OFF' },
    ];

    return (
        <div className="men-eg-container">
            <div className="eg-breadcrumb">
                <Link to="/" className="home-link">Home</Link> / <span className="current-page">Geometric Eyeglasses</span>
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
                                Geometric <span className="close-x">×</span>
                            </div>
                            <button className="reset-link">Reset Filters</button>
                        </div>
                    </div>

                    <div className="eg-grid">
                        {products.map((item) => (
                            /* કાર્ડને Link થી રેપ કર્યું છે, જે તેને ડિટેલ પેજ પર લઈ જશે */
                            <Link to={`/product/geometric/${item.id}`} key={item.id} className="eg-card-link">
                                <div className="eg-card">
                                    <div className="wishlist-icon" onClick={(e) => e.preventDefault()}> 
                                        {/* preventDefault જેથી વિશલિસ્ટ પર ક્લિક કરવાથી પેજ ચેન્જ ન થાય */}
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

export default GeometricEyeglasses;