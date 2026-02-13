import React, { useState } from 'react';
import './ProductPage.css'; // Styling mate alag file

const ProductPage = () => {
  // Dummy data for products
  const products = [
    { id: 1, name: 'Calvin Klein 21139TLBI', price: '10590', rating: 4.4, reviews: 4, img: 'https://via.placeholder.com/300x150' },
    { id: 2, name: 'Calvin Klein 22508', price: '8590', rating: 4.0, reviews: 5, img: 'https://via.placeholder.com/300x150' },
    // Tamare biji products ahiya add kari shakay
  ];

  return (
    <div className="product-container">
      {/* Sidebar Filters */}
      <aside className="sidebar">
        <h3>Frame Type</h3>
        <ul>
          <li><input type="checkbox" /> Full Rim (473)</li>
          <li><input type="checkbox" /> Rimless (29)</li>
          <li><input type="checkbox" /> Half rim (36)</li>
        </ul>

        <h3>Frame Shape</h3>
        <ul>
          <li><input type="checkbox" /> Aviator (7)</li>
          <li><input type="checkbox" /> Round (10)</li>
          <li><input type="checkbox" /> Oval (19)</li>
          <li><input type="checkbox" /> Square (248)</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="top-bar">
          <span>17 products out of 538</span>
          <div className="filters-applied">
            <span className="badge">GENDER: All ✕</span>
            <span className="badge">Sunglasses (Men) ✕</span>
          </div>
          <select className="sort-dropdown">
            <option>Default</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="wishlist-icon">♡</div>
              <img src={product.img} alt={product.name} />
              <div className="product-info">
                <span className="rating-tag">{product.rating} ★ {product.reviews}</span>
                <h4>{product.name}</h4>
                <p className="price">₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ProductPage;