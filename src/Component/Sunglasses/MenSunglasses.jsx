import React from "react";
import "./MenSunglasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";

import men1 from "../../Images/Sunglasses/men1.png";
import men2 from "../../Images/Sunglasses/men2.png";
import men3 from "../../Images/Sunglasses/men3.png";
import men4 from "../../Images/Sunglasses/men4.png";
import men5 from "../../Images/Sunglasses/men5.png";
import men6 from "../../Images/Sunglasses/men6.png";
import men7 from "../../Images/Sunglasses/men7.png";
import men8 from "../../Images/Sunglasses/men8.png";
import men9 from "../../Images/Sunglasses/men9.png";
import men10 from "../../Images/Sunglasses/men10.png";

const MenSunglasses = () => {
  const products = [
    {
      id: 1,
      img: men1,
      name: "Calvin Klein 21139TLBI",
      price: "10590.00",
      oldPrice: "11790.00",
      rating: "4.4",
      disc: "10% OFF",
    },
    {
      id: 2,
      img: men2,
      name: "Calvin Klein 22508",
      price: "8590.00",
      oldPrice: "9590.00",
      rating: "4.0",
      disc: "10% OFF",
    },
    {
      id: 3,
      img: men3,
      name: "Calvin Klein 22564LBI",
      price: "7490.00",
      oldPrice: "8290.00",
      rating: "4.4",
      disc: "10% OFF",
    },
    {
      id: 4,
      img: men4,
      name: "Calvin Klein 22565LBI",
      price: "7390.00",
      oldPrice: "8290.00",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 5,
      img: men5,
      name: "Calvin Klein 22620",
      price: "7490.00",
      oldPrice: "8390.00",
      rating: "4.8",
      disc: "10% OFF",
    },
    {
      id: 6,
      img: men6,
      name: "Calvin Klein 22615",
      price: "7490.00",
      oldPrice: "8390.00",
      rating: "4.4",
      disc: "11% OFF",
    },
    {
      id: 7,
      img: men7,
      name: "Calvin Klein 22620",
      price: "7490.00",
      oldPrice: "8390.00",
      rating: "4.4",
      disc: "11% OFF",
    },
    {
      id: 8,
      img: men8,
      name: "Calvin Klein 23116LBI",
      price: "8290.00",
      oldPrice: "9190.00",
      rating: "4.4",
      disc: "10% OFF",
    },
    {
      id: 9,
      img: men9,
      name: "Calvin Klein 22615",
      price: "8790.00",
      oldPrice: "9790.00",
      rating: "4.2",
      disc: "10% OFF",
    },
    {
      id: 10,
      img: men10,
      name: "Calvin Klein 22615",
      price: "7490.00",
      oldPrice: "8390.00",
      rating: "4.2",
      disc: "11% OFF",
    },
  ];

  return (
    <div className="men-eg-container">
      <div className="eg-breadcrumb">
        <Link to="/" className="home-link">
          Home
        </Link>{" "}
        / <span className="current-page">Sunglasses</span>{" "}
      </div>

      <div className="eg-content-wrapper">
        <Sidebar />

        <main className="eg-main">
          <div className="eg-listing-bar">
            {/* Upper row: Count and Sort */}
            <div className="bar-top">
              <span className="product-count">
                {products.length} products out of 538
              </span>
              <select className="sort-dropdown">
                <option>Default</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            {/* Lower row: Active filters (Exactly like Image 2) */}
            <div className="active-filters-row">
              <span className="gender-label">GENDER :</span>
              <div className="filter-tag">
                Men <span className="close-x">×</span>
              </div>
              <button className="reset-link">Reset Filters</button>
            </div>
          </div>

          <div className="eg-grid">
            {products.map((item) => (
              <div className="eg-card" key={item.id}>
                <div className="wishlist-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </div>

                <div className="image-container">
                  <img src={item.img} alt={item.name} />
                  {/* Rating Tag: Floating on Image 2 style */}
                  <div className="rating-tag">
                    {item.rating} <span className="star">★</span>{" "}
                    <span className="count">5</span>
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

export default MenSunglasses;
