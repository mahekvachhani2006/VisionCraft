import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Image Imports ---
import wp1_1 from "../../Images/Eyeglasses/womenpro1-1.png";
import wp1_2 from "../../Images/Eyeglasses/womenpro1-2.png";
import wp1_3 from "../../Images/Eyeglasses/womenpro1-3.png";
import wp1_4 from "../../Images/Eyeglasses/womenpro1-4.png";
import wp1_5 from "../../Images/Eyeglasses/womenpro1-5.png";

import wp2_1 from "../../Images/Eyeglasses/womenpro2-1.png";
import wp2_2 from "../../Images/Eyeglasses/womenpro2-2.png";
import wp2_3 from "../../Images/Eyeglasses/womenpro2-3.png";
import wp2_4 from "../../Images/Eyeglasses/womenpro2-4.png";
import wp2_5 from "../../Images/Eyeglasses/womenpro2-5.png";

import wp3_1 from "../../Images/Eyeglasses/womenpro3-1.png";
import wp3_2 from "../../Images/Eyeglasses/womenpro3-2.png";
import wp3_3 from "../../Images/Eyeglasses/womenpro3-3.png";
import wp3_4 from "../../Images/Eyeglasses/womenpro3-4.png";
import wp3_5 from "../../Images/Eyeglasses/womenpro3-5.png";

import wp4_1 from "../../Images/Eyeglasses/womenpro4-1.png";
import wp4_2 from "../../Images/Eyeglasses/womenpro4-2.png";
import wp4_3 from "../../Images/Eyeglasses/womenpro4-3.png";
import wp4_4 from "../../Images/Eyeglasses/womenpro4-4.png";
import wp4_5 from "../../Images/Eyeglasses/womenpro4-5.png";

import wp5_1 from "../../Images/Eyeglasses/womenpro5-1.png";
import wp5_2 from "../../Images/Eyeglasses/womenpro5-2.png";
import wp5_3 from "../../Images/Eyeglasses/womenpro5-3.png";
import wp5_4 from "../../Images/Eyeglasses/womenpro5-4.png";
import wp5_5 from "../../Images/Eyeglasses/womenpro5-5.png";

import wp6_1 from "../../Images/Eyeglasses/womenpro6-1.png";
import wp6_2 from "../../Images/Eyeglasses/womenpro6-2.png";
import wp6_3 from "../../Images/Eyeglasses/womenpro6-3.png";
import wp6_4 from "../../Images/Eyeglasses/womenpro6-4.png";
import wp6_5 from "../../Images/Eyeglasses/womenpro6-5.png";

import wp7_1 from "../../Images/Eyeglasses/womenpro7-1.png";
import wp7_2 from "../../Images/Eyeglasses/womenpro7-2.png";
import wp7_3 from "../../Images/Eyeglasses/womenpro7-3.png";
import wp7_4 from "../../Images/Eyeglasses/womenpro7-4.png";
import wp7_5 from "../../Images/Eyeglasses/womenpro7-5.png";

import wp8_1 from "../../Images/Eyeglasses/womenpro8-1.png";
import wp8_2 from "../../Images/Eyeglasses/womenpro8-2.png";
import wp8_3 from "../../Images/Eyeglasses/womenpro8-3.png";
import wp8_4 from "../../Images/Eyeglasses/womenpro8-4.png";
import wp8_5 from "../../Images/Eyeglasses/womenpro8-5.png";

import wp9_1 from "../../Images/Eyeglasses/womenpro9-1.png";
import wp9_2 from "../../Images/Eyeglasses/womenpro9-2.png";
import wp9_3 from "../../Images/Eyeglasses/womenpro9-3.png";
import wp9_4 from "../../Images/Eyeglasses/womenpro9-4.png";
import wp9_5 from "../../Images/Eyeglasses/womenpro9-5.png";

import wp10_1 from "../../Images/Eyeglasses/womenpro10-1.png";
import wp10_2 from "../../Images/Eyeglasses/womenpro10-2.png";
import wp10_3 from "../../Images/Eyeglasses/womenpro10-3.png";
import wp10_4 from "../../Images/Eyeglasses/womenpro10-4.png";
import wp10_5 from "../../Images/Eyeglasses/womenpro10-5.png";

import wp11_1 from "../../Images/Eyeglasses/womenpro11-1.png";
import wp11_2 from "../../Images/Eyeglasses/womenpro11-2.png";
import wp11_3 from "../../Images/Eyeglasses/womenpro11-3.png";
import wp11_4 from "../../Images/Eyeglasses/womenpro11-4.png";
import wp11_5 from "../../Images/Eyeglasses/womenpro11-5.png";

import wp12_1 from "../../Images/Eyeglasses/womenpro12-1.png";
import wp12_2 from "../../Images/Eyeglasses/womenpro12-2.png";
import wp12_3 from "../../Images/Eyeglasses/womenpro12-3.png";
import wp12_4 from "../../Images/Eyeglasses/womenpro12-4.png";

import wp13_1 from "../../Images/Eyeglasses/womenpro13-1.png";
import wp13_2 from "../../Images/Eyeglasses/womenpro13-2.png";
import wp13_3 from "../../Images/Eyeglasses/womenpro13-3.png";
import wp13_4 from "../../Images/Eyeglasses/womenpro13-4.png";
import wp13_5 from "../../Images/Eyeglasses/womenpro13-5.png";

import wp14_1 from "../../Images/Eyeglasses/womenpro14-1.png";
import wp14_2 from "../../Images/Eyeglasses/womenpro14-2.png";
import wp14_3 from "../../Images/Eyeglasses/womenpro14-3.png";
import wp14_4 from "../../Images/Eyeglasses/womenpro14-4.png";
import wp14_5 from "../../Images/Eyeglasses/womenpro14-5.png";

import wp15_1 from "../../Images/Eyeglasses/womenpro15-1.png";
import wp15_2 from "../../Images/Eyeglasses/womenpro15-2.png";
import wp15_3 from "../../Images/Eyeglasses/womenpro15-3.png";
import wp15_4 from "../../Images/Eyeglasses/womenpro15-4.png";
import wp15_5 from "../../Images/Eyeglasses/womenpro15-5.png";

import wp16_1 from "../../Images/Eyeglasses/womenpro16-1.png";
import wp16_2 from "../../Images/Eyeglasses/womenpro16-2.png";
import wp16_3 from "../../Images/Eyeglasses/womenpro16-3.png";
import wp16_4 from "../../Images/Eyeglasses/womenpro16-4.png";
import wp16_5 from "../../Images/Eyeglasses/womenpro16-5.png";

// Related products
import r1 from "../../Images/Eyeglasses/MenRelatedProducts1.png";
import r2 from "../../Images/Eyeglasses/MenRelatedProducts2.png";
import r3 from "../../Images/Eyeglasses/MenRelatedProducts3.png";
import r4 from "../../Images/Eyeglasses/MenRelatedProducts4.png";
import r5 from "../../Images/Eyeglasses/MenRelatedProducts5.png";
import r6 from "../../Images/Eyeglasses/MenRelatedProducts6.png";

const baseSpecs = {
  shape: "Rectangle",
  frameType: "Full Rim",
  bridgeWidth: "18.00mm",
  templeLength: "145.00mm",
  category: "eyeglasses",
  warranty: "1 Year",
  material: "Titanium",
};

const allProducts = [
  {
    id: "1",
    name: "CK Model 1",
    size: "Large",
    price: "10,590",
    oldPrice: "11,790",
    images: [wp1_1, wp1_2, wp1_3, wp1_4, wp1_5],
    lWidth: "55.00mm",
    model: "CK01",
  },
  {
    id: "2",
    name: "Calvin Klein 21139TLBI",
    size: "Medium",
    price: "10,590",
    oldPrice: "11,790",
    images: [wp2_1, wp2_2, wp2_3, wp2_4, wp2_5],
    lWidth: "54.00mm",
    model: "CK21139",
  },
  {
    id: "3",
    name: "CK Luxury Edition",
    size: "Large",
    price: "12,990",
    oldPrice: "14,500",
    images: [wp3_1, wp3_2, wp3_3, wp3_4, wp3_5],
    lWidth: "56.00mm",
    model: "CK03-LUX",
  },
  {
    id: "4",
    name: "Calvin Klein Elegant Frame",
    size: "Large",
    price: "11,890",
    oldPrice: "13,200",
    images: [wp4_1, wp4_2, wp4_3, wp4_4, wp4_5],
    lWidth: "55.00mm",
    model: "CK04-ELG",
  },
  {
    id: "5",
    name: "Calvin Klein Modern Chic",
    size: "Medium",
    price: "11,290",
    oldPrice: "12,990",
    images: [wp5_1, wp5_2, wp5_3, wp5_4, wp5_5],
    lWidth: "53.00mm",
    model: "CK05-MCH",
  },
  {
    id: "6",
    name: "CK Retro Vintage",
    size: "Small",
    price: "9,990",
    oldPrice: "11,500",
    images: [wp6_1, wp6_2, wp6_3, wp6_4, wp6_5],
    lWidth: "52.00mm",
    model: "CK06-RTV",
  },
  {
    id: "7",
    name: "CK Urban Slim",
    size: "Medium",
    price: "10,200",
    oldPrice: "11,800",
    images: [wp7_1, wp7_2, wp7_3, wp7_4, wp7_5],
    lWidth: "54.00mm",
    model: "CK07-USB",
  },
  {
    id: "8",
    name: "CK Professional Pro",
    size: "Large",
    price: "13,400",
    oldPrice: "14,900",
    images: [wp8_1, wp8_2, wp8_3, wp8_4, wp8_5],
    lWidth: "56.00mm",
    model: "CK08-PRO",
  },
  {
    id: "9",
    name: "CK Classy Gold",
    size: "Medium",
    price: "11,500",
    oldPrice: "12,800",
    images: [wp9_1, wp9_2, wp9_3, wp9_4, wp9_5],
    lWidth: "53.00mm",
    model: "CK09-GLD",
  },
  {
    id: "10",
    name: "CK Office Classic",
    size: "Medium",
    price: "9,800",
    oldPrice: "11,000",
    images: [wp10_1, wp10_2, wp10_3, wp10_4, wp10_5],
    lWidth: "54.00mm",
    model: "CK10-OFF",
  },
  {
    id: "11",
    name: "CK Diva Edition",
    size: "Large",
    price: "14,200",
    oldPrice: "15,500",
    images: [wp11_1, wp11_2, wp11_3, wp11_4, wp11_5],
    lWidth: "55.00mm",
    model: "CK11-DIV",
  },
  {
    id: "12",
    name: "CK Minimalist",
    size: "Small",
    price: "10,990",
    oldPrice: "12,500",
    images: [wp12_1, wp12_2, wp12_3, wp12_4],
    lWidth: "52.00mm",
    model: "CK12-MIN",
  },
  {
    id: "13",
    name: "CK Vogue Style",
    size: "Large",
    price: "12,600",
    oldPrice: "13,900",
    images: [wp13_1, wp13_2, wp13_3, wp13_4, wp13_5],
    lWidth: "56.00mm",
    model: "CK13-VOG",
  },
  {
    id: "14",
    name: "CK Velvet Frame",
    size: "Medium",
    price: "11,200",
    oldPrice: "12,500",
    images: [wp14_1, wp14_2, wp14_3, wp14_4, wp14_5],
    lWidth: "54.00mm",
    model: "CK14-VLT",
  },
  {
    id: "15",
    name: "CK Crystal Clear",
    size: "Small",
    price: "10,800",
    oldPrice: "11,900",
    images: [wp15_1, wp15_2, wp15_3, wp15_4, wp15_5],
    lWidth: "52.00mm",
    model: "CK15-CRY",
  },
  {
    id: "16",
    name: "CK Royal Gold",
    size: "Large",
    price: "13,900",
    oldPrice: "15,200",
    images: [wp16_1, wp16_2, wp16_3, wp16_4, wp16_5],
    lWidth: "55.00mm",
    model: "CK16-ROY",
  },
].map((p) => ({
  ...p,
  brand: "CALVIN KLEIN",
  discount: "10% OFF",
  specs: {
    ...baseSpecs,
    lensWidth: p.lWidth,
    frameSize: p.size,
    model: p.model,
  },
}));

const relatedProducts = [
  { id: "101", name: "CK Style 1", price: "8790", oldPrice: "9790", img: r1 },
  { id: "102", name: "CK Style 2", price: "8590", oldPrice: "9590", img: r2 },
  { id: "103", name: "CK Style 3", price: "7490", oldPrice: "8390", img: r3 },
  { id: "104", name: "CK Style 4", price: "8200", oldPrice: "9200", img: r4 },
  { id: "105", name: "CK Style 5", price: "7990", oldPrice: "8990", img: r5 },
  { id: "106", name: "CK Style 6", price: "9100", oldPrice: "10100", img: r6 },
];

const RectangleProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const product = allProducts.find((p) => p.id === id);

  useEffect(() => window.scrollTo(0, 0), [id]);

  if (!product)
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Product Not Found!
      </div>
    );

  const handleScroll = (dir) => {
    if (scrollRef.current)
      scrollRef.current.scrollLeft += dir === "left" ? -350 : 350;
  };

  return (
    <div className="pd-container">
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <Link to="/eyeglasses/women">Rectangle Eyeglasses</Link> /{" "}
        <span>{product.name}</span>
      </div>

      <div className="pd-content">
        <div className="pd-image-grid">
          {product.images.map((img, i) => (
            <div key={i} className="pd-image-item">
              <img src={img} alt="view" />
            </div>
          ))}
        </div>

        <div className="pd-details-section">
          <div className="pd-header-row">
            <p className="pd-brand">{product.brand}</p>
            <FiHeart className="pd-wishlist-icon" />
          </div>
          <h1 className="pd-name">{product.name}</h1>
          <p className="pd-size">Size : {product.size}</p>

          <div className="pd-price-container">
            <span className="pd-price">₹{product.price}</span>
            <span className="pd-old-price">₹{product.oldPrice}</span>
            <span className="pd-discount">{product.discount}</span>
          </div>

          <button
            className="pd-add-to-cart"
            onClick={() => navigate("/checkout")}
          > ADD TO CART </button>

          <div className="pd-spec-container" style={{ marginTop: "30px" }}>
            <h3>Specifications</h3>
            <div className="pd-spec-grid">
              {Object.entries(product.specs).map(([key, value]) => (
                <div
                  className="spec-row"
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  <span
                    className="spec-key"
                    style={{ textTransform: "capitalize", color: "#888" }}
                  >
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  <span className="spec-value" style={{ fontWeight: "500" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="related-section" style={{ marginTop: "60px" }}>
        <div className="related-header">
          <h2>Related Products</h2>
          <p>You might also like these products</p>
        </div>

        <div
          className="related-carousel-wrapper"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <button
            className="nav-btn-round prev"
            onClick={() => handleScroll("left")}
          >
            <FiChevronLeft />
          </button>

          <div
            className="related-grid"
            ref={scrollRef}
            style={{
              display: "flex",
              overflowX: "hidden",
              scrollBehavior: "smooth",
              gap: "20px",
              padding: "10px",
            }}
          >
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="related-card"
                style={{ minWidth: "280px", cursor: "pointer" }}
                onClick={() => {
                  const current = parseInt(id);
                  const nextId = current >= 16 ? 1 : current + 1;
                  navigate(`/product/women/${nextId}`);
                }}
              >
                <div className="related-img-box">
                  <img
                    src={item.img}
                    alt={item.name}
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="related-info" style={{ marginTop: "10px" }}>
                  <h4>{item.name}</h4>
                  <div className="rel-prices">
                    <span className="curr-p">₹{item.price}</span>
                    <span
                      className="old-p"
                      style={{
                        textDecoration: "line-through",
                        marginLeft: "10px",
                        color: "gray",
                      }}
                    >
                      ₹{item.oldPrice}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            className="nav-btn-round next"
            onClick={() => handleScroll("right")}
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RectangleProductDetail;
