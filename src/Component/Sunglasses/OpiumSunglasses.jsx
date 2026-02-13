import React from "react";
import "./MenSunglasses.css";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";

import Opium1 from "../../Images/Sunglasses/Opium1.png";
import Opium2 from "../../Images/Sunglasses/Opium2.png";
import Opium3 from "../../Images/Sunglasses/Opium3.png";
import Opium4 from "../../Images/Sunglasses/Opium4.png";
import Opium5 from "../../Images/Sunglasses/Opium5.png";
import Opium6 from "../../Images/Sunglasses/Opium6.png";
import Opium7 from "../../Images/Sunglasses/Opium7.png";
import Opium8 from "../../Images/Sunglasses/Opium8.png";
import Opium9 from "../../Images/Sunglasses/Opium9.png";
import Opium10 from "../../Images/Sunglasses/Opium10.png";
import Opium11 from "../../Images/Sunglasses/Opium11.png";
import Opium12 from "../../Images/Sunglasses/Opium12.png";
import Opium13 from "../../Images/Sunglasses/Opium13.png";
import Opium14 from "../../Images/Sunglasses/Opium14.png";

const OpiumSunglasses = () => {
  const products = [
    {
      id: 1,
      img: Opium1,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 2,
      img: Opium2,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 3,
      img: Opium3,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 4,
      img: Opium4,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 5,
      img: Opium5,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 6,
      img: Opium6,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 7,
      img: Opium7,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 8,
      img: Opium8,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 9,
      img: Opium9,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 10,
      img: Opium10,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 11,
      img: Opium11,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 12,
      img: Opium12,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 13,
      img: Opium13,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
      disc: "11% OFF",
    },
    {
      id: 14,
      img: Opium14,
      name: "Calvin Klein 20530",
      price: "₹8,490",
      oldPrice: "₹9,490",
      rating: "4.8",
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
              <span className="gender-label">FRAME TYPE :</span>
              <div className="filter-tag">
                Opium <span className="close-x">×</span>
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

export default OpiumSunglasses;
