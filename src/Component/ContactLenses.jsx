import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styling/ContactLenses.css';

// તમારા ફાઇલ સ્ટ્રક્ચર મુજબ ઈમેજ ઈમ્પોર્ટ
import img1 from '../Images/ContactLenses/1.png';
import img2 from '../Images/ContactLenses/2.png';
import img3 from '../Images/ContactLenses/3.png';

const ContactLenses = () => {
    const navigate = useNavigate();

    const products = [
        { id: 1, name: "Bausch & Lomb iConnect 3 Lens Monthly", price: "364.00", rating: "4.4", reviews: "5", img: img1 },
        { id: 2, name: "Bausch & Lomb iConnect 6 Lens Monthly", price: "608.00", rating: "4.4", reviews: "5", img: img2 },
        { id: 3, name: "Bausch & Lomb Optima 38 Yearly", price: "1049.00", oldPrice: "1218.00", discount: "14% OFF", rating: "4.4", reviews: "5", img: img3 }
    ];

    return (
        <div className="accessories-container">
            {/* Breadcrumb Section */}
            <div className="breadcrumb-section">
                <span className="home-link" onClick={() => navigate('/')}>Home</span>
                <span className="separator"> / </span>
                <span className="current-page">Contact Lenses</span>
            </div>

            {/* Results Filter Bar (લાઇટ ગ્રે પટ્ટી) */}
            <div className="results-filter-bar">
                <span className="count-text">{products.length} products found</span>
                <div className="sort-container">
                    <select className="sort-select">
                        <option>Default</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Product Grid - એક લાઈનમાં ૩ કાર્ડ્સ */}
            <div className="product-grid">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="wishlist-icon">♡</div>
                        
                        <div className="img-wrapper">
                            <img src={product.img} alt={product.name} />
                           
                            
                        </div>

                        <div className="rating-tag">
                            {product.rating} <span className="star-icon">★</span> | {product.reviews}
                        </div>

                        <h3 className="product-name">{product.name}</h3>
                        
                        <div className="price-box">
                            <span className="product-price">₹{product.price}</span>
                            {product.oldPrice && <span className="old-price">₹{product.oldPrice}</span>}
                            {product.discount && <span className="discount-tag">({product.discount})</span>}
                        </div>

                        
                    </div>
                ))}
            </div>
            
            <div className="end-of-results">
                <p className="end-text">You've reached the end of the products<br />
                Showing all {products.length} products</p>
            </div>
        </div>
    );
};

export default ContactLenses;