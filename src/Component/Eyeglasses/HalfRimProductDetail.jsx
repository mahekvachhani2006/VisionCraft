import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Half Rim Image Imports (halfrimpro1-1 to halfrimpro16-5) ---
import hr1_1 from "../../Images/Eyeglasses/halfrimpro1-1.png";
import hr1_2 from "../../Images/Eyeglasses/halfrimpro1-2.png";
import hr1_3 from "../../Images/Eyeglasses/halfrimpro1-3.png";
import hr1_4 from "../../Images/Eyeglasses/halfrimpro1-4.png";
import hr1_5 from "../../Images/Eyeglasses/halfrimpro1-5.png";

import hr2_1 from "../../Images/Eyeglasses/halfrimpro2-1.png";
import hr2_2 from "../../Images/Eyeglasses/halfrimpro2-2.png";
import hr2_3 from "../../Images/Eyeglasses/halfrimpro2-3.png";
import hr2_4 from "../../Images/Eyeglasses/halfrimpro2-4.png";
import hr2_5 from "../../Images/Eyeglasses/halfrimpro2-5.png";

// Note: Baki na products (3 thi 16) mate tame upar mujab imports add kari sako chho.

const baseSpecs = {
  shape: "Rectangle",
  frameType: "Half Rim",
  bridgeWidth: "18.00mm",
  templeLength: "145.00mm",
  category: "Half Rim Eyeglasses",
  warranty: "1 Year",
  material: "Premium Titanium / Metal",
};

const allProducts = [
  { id: "1", name: "Calvin Klein 20530", size: "Large", price: "8,490", oldPrice: "9,490", images: [hr1_1, hr1_2, hr1_3, hr1_4, hr1_5], lWidth: "55.00mm", model: "CK20530" },
  { id: "2", name: "Calvin Klein 21139TLBI", size: "Medium", price: "10,590", oldPrice: "11,790", images: [hr2_1, hr2_2, hr2_3, hr2_4, hr2_5], lWidth: "54.00mm", model: "CK21139" },
  { id: "3", name: "Calvin Klein 2152I", size: "Large", price: "8,590", oldPrice: "7,090", images: [hr1_1], lWidth: "56.00mm", model: "CK2152I" },
  { id: "4", name: "Calvin Klein 22508", size: "Large", price: "8,590", oldPrice: "9,590", images: [hr2_1], lWidth: "55.00mm", model: "CK22508" },
  { id: "5", name: "Calvin Klein 22564LBI", size: "Medium", price: "7,490", oldPrice: "8,290", images: [hr1_1], lWidth: "53.00mm", model: "CK22564" },
  { id: "6", name: "Calvin Klein 22565LBI", size: "Small", price: "7,390", oldPrice: "8,290", images: [hr2_1], lWidth: "52.00mm", model: "CK22565" },
  { id: "7", name: "Calvin Klein 22565LBI-B", size: "Medium", price: "7,390", oldPrice: "8,250", images: [hr1_1], lWidth: "54.00mm", model: "CK22565-B" },
  { id: "8", name: "Calvin Klein 22615", size: "Large", price: "7,490", oldPrice: "8,390", images: [hr2_1], lWidth: "56.00mm", model: "CK22615" },
  { id: "9", name: "Calvin Klein 22620", size: "Medium", price: "7,490", oldPrice: "8,390", images: [hr1_1], lWidth: "53.00mm", model: "CK22620" },
  { id: "10", name: "Calvin Klein 23119LBI", size: "Medium", price: "8,790", oldPrice: "9,790", images: [hr2_1], lWidth: "54.00mm", model: "CK23119" },
  { id: "11", name: "Calvin Klein 20530-X", size: "Large", price: "8,490", oldPrice: "9,490", images: [hr1_1], lWidth: "55.00mm", model: "CK20530-X" },
  { id: "12", name: "Calvin Klein 21139TLBI-X", size: "Small", price: "10,590", oldPrice: "11,790", images: [hr2_1], lWidth: "52.00mm", model: "CK21139-X" },
  { id: "13", name: "Calvin Klein 2152I-Elite", size: "Large", price: "8,590", oldPrice: "7,090", images: [hr1_1], lWidth: "56.00mm", model: "CK2152I-E" },
  { id: "14", name: "Calvin Klein 22508-Pro", size: "Medium", price: "8,590", oldPrice: "9,590", images: [hr2_1], lWidth: "54.00mm", model: "CK22508-P" },
  { id: "15", name: "Calvin Klein 22564LBI-S", size: "Small", price: "7,490", oldPrice: "8,290", images: [hr1_1], lWidth: "52.00mm", model: "CK22564-S" },
  { id: "16", name: "Calvin Klein 22565LBI-R", size: "Large", price: "7,390", oldPrice: "8,290", images: [hr2_1], lWidth: "55.00mm", model: "CK22565-R" },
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

const HalfRimProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const product = allProducts.find((p) => p.id === id);

  // Page refresh thashe tyare upar scroll thase
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product)
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        <h2>Product Not Found!</h2>
        <Link to="/eyeglasses/halfrim">Back to Collection</Link>
      </div>
    );

  const handleScroll = (dir) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = dir === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="pd-container">
      {/* Breadcrumb Section */}
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <Link to="/eyeglasses/halfrim">Half Rim Eyeglasses</Link> /{" "}
        <span>{product.name}</span>
      </div>

      <div className="pd-content">
        {/* Left Side: Product Images */}
        <div className="pd-image-grid">
          {product.images.map((img, i) => (
            <div key={i} className="pd-image-item">
              <img src={img} alt={`${product.name} view ${i + 1}`} />
            </div>
          ))}
        </div>

        {/* Right Side: Details */}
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

          <div className="pd-actions">
            <button className="pd-add-to-cart" onClick={() => navigate("/checkout")}>
              ADD TO CART
            </button>
          </div>

          <div className="pd-spec-container">
            <h3>Specifications</h3>
            <div className="pd-spec-grid">
              {Object.entries(product.specs).map(([key, value]) => (
                <div className="spec-row" key={key}>
                  <span className="spec-key">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                  <span className="spec-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products - Scrollbar Hidden */}
      <div className="related-section">
        <div className="related-header">
          <h2>Related Products</h2>
          <p>You might also like these styles</p>
        </div>

        <div className="related-carousel-wrapper" style={{ position: "relative" }}>
          <button className="nav-btn-round prev" onClick={() => handleScroll("left")}>
            <FiChevronLeft />
          </button>

          <div 
            className="related-grid" 
            ref={scrollRef}
            style={{
                display: "flex",
                overflowX: "auto",
                scrollBehavior: "smooth",
                gap: "20px",
                padding: "10px",
                scrollbarWidth: "none", 
                msOverflowStyle: "none", 
            }}
          >
            {/* CSS to hide scrollbar in Chrome/Safari */}
            <style>
              {`
                .related-grid::-webkit-scrollbar {
                  display: none;
                }
              `}
            </style>

            {allProducts.filter(p => p.id !== id).map((item) => (
              <div
                key={item.id}
                className="related-card"
                style={{ minWidth: "280px", cursor: "pointer" }}
                onClick={() => navigate(`/product/halfrim/${item.id}`)}
              >
                <div className="related-img-box">
                  <img src={item.images[0]} alt={item.name} />
                </div>
                <div className="related-info">
                  <h4>{item.name}</h4>
                  <div className="rel-prices">
                    <span className="curr-p">₹{item.price}</span>
                    <span className="old-p">₹{item.oldPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="nav-btn-round next" onClick={() => handleScroll("right")}>
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HalfRimProductDetail;