import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Kids Image Imports ---
import kp1_1 from "../../Images/Eyeglasses/kidspro1-1.png";
import kp1_2 from "../../Images/Eyeglasses/kidspro1-2.png";
import kp1_3 from "../../Images/Eyeglasses/kidspro1-3.png";
import kp1_4 from "../../Images/Eyeglasses/kidspro1-4.png";
import kp1_5 from "../../Images/Eyeglasses/kidspro1-5.png";

import kp2_1 from "../../Images/Eyeglasses/kidspro2-1.png";
import kp2_2 from "../../Images/Eyeglasses/kidspro2-2.png";
import kp2_3 from "../../Images/Eyeglasses/kidspro2-3.png";
import kp2_4 from "../../Images/Eyeglasses/kidspro2-4.png";
import kp2_5 from "../../Images/Eyeglasses/kidspro2-5.png";

import kp3_1 from "../../Images/Eyeglasses/kidspro3-1.png";
import kp3_2 from "../../Images/Eyeglasses/kidspro3-2.png";
import kp3_3 from "../../Images/Eyeglasses/kidspro3-3.png";
import kp3_4 from "../../Images/Eyeglasses/kidspro3-4.png";
import kp3_5 from "../../Images/Eyeglasses/kidspro3-5.png";

import kp4_1 from "../../Images/Eyeglasses/kidspro4-1.png";
import kp4_2 from "../../Images/Eyeglasses/kidspro4-2.png";
import kp4_3 from "../../Images/Eyeglasses/kidspro4-3.png";
import kp4_4 from "../../Images/Eyeglasses/kidspro4-4.png";
import kp4_5 from "../../Images/Eyeglasses/kidspro4-5.png";

import kp5_1 from "../../Images/Eyeglasses/kidspro5-1.png";
import kp5_2 from "../../Images/Eyeglasses/kidspro5-2.png";
import kp5_3 from "../../Images/Eyeglasses/kidspro5-3.png";
import kp5_4 from "../../Images/Eyeglasses/kidspro5-4.png";
import kp5_5 from "../../Images/Eyeglasses/kidspro5-5.png";

import kp6_1 from "../../Images/Eyeglasses/kidspro6-1.png";
import kp6_2 from "../../Images/Eyeglasses/kidspro6-2.png";
import kp6_3 from "../../Images/Eyeglasses/kidspro6-3.png";
import kp6_4 from "../../Images/Eyeglasses/kidspro6-4.png";
import kp6_5 from "../../Images/Eyeglasses/kidspro6-5.png";

import kp7_1 from "../../Images/Eyeglasses/kidspro7-1.png";
import kp7_2 from "../../Images/Eyeglasses/kidspro7-2.png";
import kp7_3 from "../../Images/Eyeglasses/kidspro7-3.png";
import kp7_4 from "../../Images/Eyeglasses/kidspro7-4.png";
import kp7_5 from "../../Images/Eyeglasses/kidspro7-5.png";

import kp8_1 from "../../Images/Eyeglasses/kidspro8-1.png";
import kp8_2 from "../../Images/Eyeglasses/kidspro8-2.png";
import kp8_3 from "../../Images/Eyeglasses/kidspro8-3.png";
import kp8_4 from "../../Images/Eyeglasses/kidspro8-4.png";
import kp8_5 from "../../Images/Eyeglasses/kidspro8-5.png";

import kp9_1 from "../../Images/Eyeglasses/kidspro9-1.png";
import kp9_2 from "../../Images/Eyeglasses/kidspro9-2.png";
import kp9_3 from "../../Images/Eyeglasses/kidspro9-3.png";
import kp9_4 from "../../Images/Eyeglasses/kidspro9-4.png";
import kp9_5 from "../../Images/Eyeglasses/kidspro9-5.png";

import kp10_1 from "../../Images/Eyeglasses/kidspro10-1.png";
import kp10_2 from "../../Images/Eyeglasses/kidspro10-2.png";
import kp10_3 from "../../Images/Eyeglasses/kidspro10-3.png";
import kp10_4 from "../../Images/Eyeglasses/kidspro10-4.png";
import kp10_5 from "../../Images/Eyeglasses/kidspro10-5.png";

// FIX: Ensure kp11_4 and kp11_5 are imported
import kp11_1 from "../../Images/Eyeglasses/kidspro11-1.png";
import kp11_2 from "../../Images/Eyeglasses/kidspro11-2.png";
import kp11_3 from "../../Images/Eyeglasses/kidspro11-3.png";
import kp11_4 from "../../Images/Eyeglasses/kidspro11-4.png";


import kp12_1 from "../../Images/Eyeglasses/kidspro12-1.png";
import kp12_2 from "../../Images/Eyeglasses/kidspro12-2.png";
import kp12_3 from "../../Images/Eyeglasses/kidspro12-3.png";
import kp12_4 from "../../Images/Eyeglasses/kidspro12-4.png";

import kp13_1 from "../../Images/Eyeglasses/kidspro13-1.png";
import kp13_2 from "../../Images/Eyeglasses/kidspro13-2.png";
import kp13_3 from "../../Images/Eyeglasses/kidspro13-3.png";
import kp13_4 from "../../Images/Eyeglasses/kidspro13-4.png";
import kp13_5 from "../../Images/Eyeglasses/kidspro13-5.png";

import kp14_1 from "../../Images/Eyeglasses/kidspro14-1.png";
import kp14_2 from "../../Images/Eyeglasses/kidspro14-2.png";
import kp14_3 from "../../Images/Eyeglasses/kidspro14-3.png";
import kp14_4 from "../../Images/Eyeglasses/kidspro14-4.png";
import kp14_5 from "../../Images/Eyeglasses/kidspro14-5.png";

import kp15_1 from "../../Images/Eyeglasses/kidspro15-1.png";
import kp15_2 from "../../Images/Eyeglasses/kidspro15-2.png";
import kp15_3 from "../../Images/Eyeglasses/kidspro15-3.png";
import kp15_4 from "../../Images/Eyeglasses/kidspro15-4.png";
import kp15_5 from "../../Images/Eyeglasses/kidspro15-5.png";

import kp16_1 from "../../Images/Eyeglasses/kidspro16-1.png";
import kp16_2 from "../../Images/Eyeglasses/kidspro16-2.png";
import kp16_3 from "../../Images/Eyeglasses/kidspro16-3.png";
import kp16_4 from "../../Images/Eyeglasses/kidspro16-4.png";
import kp16_5 from "../../Images/Eyeglasses/kidspro16-5.png";

// Related products
import r1 from "../../Images/Eyeglasses/MenRelatedProducts1.png";
import r2 from "../../Images/Eyeglasses/MenRelatedProducts2.png";
import r3 from "../../Images/Eyeglasses/MenRelatedProducts3.png";
import r4 from "../../Images/Eyeglasses/MenRelatedProducts4.png";
import r5 from "../../Images/Eyeglasses/MenRelatedProducts5.png";
import r6 from "../../Images/Eyeglasses/MenRelatedProducts6.png";

const baseSpecs = {
  shape: "Rectangle / Round",
  frameType: "Full Rim",
  bridgeWidth: "16.00mm",
  templeLength: "130.00mm",
  category: "kids eyeglasses",
  warranty: "1 Year",
  material: "Acetate (Kid-Safe)",
};

const allProducts = [
  { id: "1", name: "Junior Adventure 01", size: "Small", price: "3,590", oldPrice: "4,200", images: [kp1_1, kp1_2, kp1_3, kp1_4, kp1_5], lWidth: "46mm", model: "KID-01" },
  { id: "2", name: "Tiny Trendsetter", size: "Medium", price: "3,800", oldPrice: "4,500", images: [kp2_1, kp2_2, kp2_3, kp2_4, kp2_5], lWidth: "48mm", model: "KID-02" },
  { id: "3", name: "Smart Scholar Kids", size: "Small", price: "4,100", oldPrice: "4,900", images: [kp3_1, kp3_2, kp3_3, kp3_4, kp3_5], lWidth: "47mm", model: "KID-03" },
  { id: "4", name: "Active Play Frame", size: "Large", price: "3,290", oldPrice: "3,990", images: [kp4_1, kp4_2, kp4_3, kp4_4, kp4_5], lWidth: "50mm", model: "KID-04" },
  { id: "5", name: "Junior Modern Blue", size: "Medium", price: "3,700", oldPrice: "4,400", images: [kp5_1, kp5_2, kp5_3, kp5_4, kp5_5], lWidth: "48mm", model: "KID-05" },
  { id: "6", name: "Playful Purple Junior", size: "Small", price: "3,400", oldPrice: "4,100", images: [kp6_1, kp6_2, kp6_3, kp6_4, kp6_5], lWidth: "46mm", model: "KID-06" },
  { id: "7", name: "Bright Eyes Classic", size: "Medium", price: "3,990", oldPrice: "4,700", images: [kp7_1, kp7_2, kp7_3, kp7_4, kp7_5], lWidth: "48mm", model: "KID-07" },
  { id: "8", name: "Cool Kid Crystal", size: "Small", price: "4,500", oldPrice: "5,200", images: [kp8_1, kp8_2, kp8_3, kp8_4, kp8_5], lWidth: "45mm", model: "KID-08" },
  { id: "9", name: "Junior Urban Style", size: "Medium", price: "3,650", oldPrice: "4,300", images: [kp9_1, kp9_2, kp9_3, kp9_4, kp9_5], lWidth: "47mm", model: "KID-09" },
  { id: "10", name: "Little Legend Square", size: "Small", price: "3,890", oldPrice: "4,600", images: [kp10_1, kp10_2, kp10_3, kp10_4, kp10_5], lWidth: "46mm", model: "KID-10" },
  { id: "11", name: "Junior Diva Edition", size: "Medium", price: "4,200", oldPrice: "5,000", images: [kp11_1, kp11_2, kp11_3, kp11_4], lWidth: "48mm", model: "KID-11" },
  { id: "12", name: "Minimalist Mini", size: "Small", price: "3,100", oldPrice: "3,800", images: [kp12_1, kp12_2, kp12_3, kp12_4], lWidth: "44mm", model: "KID-12" },
  { id: "13", name: "Active Junior Pro", size: "Large", price: "4,600", oldPrice: "5,400", images: [kp13_1, kp13_2, kp13_3, kp13_4, kp13_5], lWidth: "50mm", model: "KID-13" },
  { id: "14", name: "Candy Color Frame", size: "Medium", price: "3,550", oldPrice: "4,200", images: [kp14_1, kp14_2, kp14_3, kp14_4, kp14_5], lWidth: "47mm", model: "KID-14" },
  { id: "15", name: "Smarty Pants Blue", size: "Small", price: "3,950", oldPrice: "4,700", images: [kp15_1, kp15_2, kp15_3, kp15_4, kp15_5], lWidth: "46mm", model: "KID-15" },
  { id: "16", name: "Royal Junior Elite", size: "Medium", price: "5,500", oldPrice: "6,800", images: [kp16_1, kp16_2, kp16_3, kp16_4, kp16_5], lWidth: "48mm", model: "KID-16" },
].map((p) => ({
  ...p,
  brand: "VISION CRAFT KIDS",
  discount: "15% OFF",
  specs: { ...baseSpecs, lensWidth: p.lWidth, frameSize: p.size, model: p.model },
}));

const relatedProducts = [
  { id: "101", name: "Junior Style A", price: "2790", oldPrice: "3490", img: r1 },
  { id: "102", name: "Junior Style B", price: "2590", oldPrice: "3290", img: r2 },
  { id: "103", name: "Junior Style C", price: "2490", oldPrice: "3190", img: r3 },
  { id: "104", name: "Junior Style D", price: "2200", oldPrice: "2900", img: r4 },
];

const KidsProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const product = allProducts.find((p) => p.id === id);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!product) return <div style={{ padding: "100px", textAlign: "center" }}>Product Not Found!</div>;

  const handleScroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollLeft += dir === "left" ? -350 : 350;
  };

  return (
    <div className="pd-container">
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link> / <Link to="/eyeglasses/kids">Kids Eyeglasses</Link> / <span>{product.name}</span>
      </div>

      <div className="pd-content">
        <div className="pd-image-grid">
          {product.images.map((img, i) => (
            <div key={i} className="pd-image-item"><img src={img} alt="Kids Eyewear" /></div>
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

          <button className="pd-add-to-cart" onClick={() => navigate("/checkout")}> ADD TO CART </button>

          <div className="pd-spec-container" style={{ marginTop: "30px" }}>
            <h3>Product Specifications</h3>
            <div className="pd-spec-grid">
              {Object.entries(product.specs).map(([key, value]) => (
                <div className="spec-row" key={key} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f0f0f0" }}>
                  <span className="spec-key" style={{ textTransform: "capitalize", color: "#888" }}>{key.replace(/([A-Z])/g, " $1").trim()}</span>
                  <span className="spec-value" style={{ fontWeight: "500" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="related-section" style={{ marginTop: "60px" }}>
        <div className="related-header">
          <h2>Related for Kids</h2>
          <p>Explore more styles for your little ones</p>
        </div>

        <div className="related-carousel-wrapper" style={{ position: "relative", display: "flex", alignItems: "center" }}>
          <button className="nav-btn-round prev" onClick={() => handleScroll("left")}><FiChevronLeft /></button>
          <div className="related-grid" ref={scrollRef} style={{ display: "flex", overflowX: "hidden", scrollBehavior: "smooth", gap: "20px", padding: "10px" }}>
            {relatedProducts.map((item) => (
              <div key={item.id} className="related-card" style={{ minWidth: "280px", cursor: "pointer" }} 
                onClick={() => {
                  const nextId = (parseInt(id) % 16) + 1;
                  navigate(`/product/kids/${nextId}`);
                }}>
                <div className="related-img-box"><img src={item.img} alt={item.name} style={{ width: "100%" }} /></div>
                <div className="related-info" style={{ marginTop: "10px" }}>
                  <h4>{item.name}</h4>
                  <div className="rel-prices">
                    <span className="curr-p">₹{item.price}</span>
                    <span className="old-p" style={{ textDecoration: "line-through", marginLeft: "10px", color: "gray" }}>₹{item.oldPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="nav-btn-round next" onClick={() => handleScroll("right")}><FiChevronRight /></button>
        </div>
      </div>
    </div>
  );
};

export default KidsProductDetail;