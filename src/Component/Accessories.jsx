import React from 'react';
import '../Styling/Accessories.css';

// ઈમેજ ઈમ્પોર્ટ
import img1 from '../Images/Accessories/1.png';
import img2 from '../Images/Accessories/2.png';
import img3 from '../Images/Accessories/3.png';
import img4 from '../Images/Accessories/4.png';
import img5 from '../Images/Accessories/5.png';

const Accessories = () => {
    const products = [
        { id: 1, name: 'Bausch & Lomb Biotrue 120ml Contact Lens Solution', price: '360.00', rating: '3.8', img: img1 },
        { id: 2, name: 'Bausch & Lomb Biotrue 300ml Contact Lens Solution', price: '599.00', rating: '4.6', img: img2 },
        { id: 3, name: 'Bausch & Lomb Biotrue 60ml Contact Lens Solution', price: '190.00', rating: '3.8', img: img3 },
        { id: 4, name: 'Premium Lens Case - Blue Edition', price: '150.00', rating: '4.2', img: img4 },
        { id: 5, name: 'Soft Contact Lens Tweezers / Inserter', price: '99.00', rating: '4.0', img: img5 },
    ];

    return (
        <div className="accessories-container">
            {/* ૧. Breadcrumb: Home / Accessories */}
            <div className="breadcrumb-section">
                <span className="home-link" onClick={() => window.location.href='/'}>Home</span>
                <span className="separator"> / </span>
                <span className="current-page">Accessories</span>
            </div>

            {/* ૨. Results Bar: ગ્રે પટ્ટી અને ડ્રોપડાઉન */}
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

            {/* ૩. Product Grid */}
            <div className="product-grid">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="wishlist-icon">♡</div>
                        <div className="img-wrapper">
                            <img src={product.img} alt={product.name} />
                        </div>
                        <div className="rating-tag">
                            {product.rating} ★ | 5
                        </div>
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-price">₹{product.price}</p>
                    </div>
                ))}
            </div>
            
            {/* ૪. End of products text */}
            <div className="end-of-results">
                <p className="end-text">You've reached the end of the products
<br />
Showing all 5 products</p>
            </div>
        </div>
    );
};

export default Accessories;