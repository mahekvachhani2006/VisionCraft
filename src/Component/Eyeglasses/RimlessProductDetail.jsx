import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Rimless Image Imports ---
import r1_1 from "../../Images/Eyeglasses/rimless1-1.png";
import r1_2 from "../../Images/Eyeglasses/rimless1-2.png";
import r1_3 from "../../Images/Eyeglasses/rimless1-3.png";
import r1_4 from "../../Images/Eyeglasses/rimless1-4.png";
import r1_5 from "../../Images/Eyeglasses/rimless1-5.png";

import r2_1 from "../../Images/Eyeglasses/rimless2-1.png";
import r2_2 from "../../Images/Eyeglasses/rimless2-2.png";
import r2_3 from "../../Images/Eyeglasses/rimless2-3.png";
import r2_4 from "../../Images/Eyeglasses/rimless2-4.png";
import r2_5 from "../../Images/Eyeglasses/rimless2-5.png";

const baseSpecs = {
  shape: "Rectangle",
  frameType: "Rimless",
  bridgeWidth: "18.00mm",
  templeLength: "145.00mm",
  category: "Rimless Eyeglasses",
  warranty: "1 Year",
  material: "Titanium",
};

const allProducts = [
  { id: "1", name: "Calvin Klein 20530", size: "Large", price: "8,490", oldPrice: "9,490", images: [r1_1, r1_2, r1_3, r1_4, r1_5], lWidth: "55.00mm", model: "CK20530" },
  { id: "2", name: "Calvin Klein 21139TLBI", size: "Medium", price: "10,590", oldPrice: "11,790", images: [r2_1, r2_2, r2_3, r2_4, r2_5], lWidth: "54.00mm", model: "CK21139" },
  { id: "3", name: "Calvin Klein 2152I", size: "Large", price: "8,590", oldPrice: "7,090", images: [r1_1], lWidth: "56.00mm", model: "CK2152I" },
  { id: "4", name: "Calvin Klein 22508", size: "Large", price: "8,590", oldPrice: "9,590", images: [r2_1], lWidth: "55.00mm", model: "CK22508" },
  { id: "5", name: "Calvin Klein 22564LBI", size: "Medium", price: "7,490", oldPrice: "8,290", images: [r1_1], lWidth: "53.00mm", model: "CK22564" },
  { id: "6", name: "Calvin Klein 22565LBI", size: "Small", price: "7,390", oldPrice: "8,290", images: [r2_1], lWidth: "52.00mm", model: "CK22565" },
  { id: "7", name: "Calvin Klein 22565LBI-B", size: "Medium", price: "7,390", oldPrice: "8,250", images: [r1_1], lWidth: "54.00mm", model: "CK22565-B" },
  { id: "8", name: "Calvin Klein 22615", size: "Large", price: "7,490", oldPrice: "8,390", images: [r2_1], lWidth: "56.00mm", model: "CK22615" },
  { id: "9", name: "Calvin Klein 22620", size: "Medium", price: "7,490", oldPrice: "8,390", images: [r1_1], lWidth: "53.00mm", model: "CK22620" },
  { id: "10", name: "Calvin Klein 23119LBI", size: "Medium", price: "8,790", oldPrice: "9,790", images: [r2_1], lWidth: "54.00mm", model: "CK23119" },
  { id: "11", name: "Calvin Klein 20530-X", size: "Large", price: "8,490", oldPrice: "9,490", images: [r1_1], lWidth: "55.00mm", model: "CK20530-X" },
  { id: "12", name: "Calvin Klein 21139TLBI-X", size: "Small", price: "10,590", oldPrice: "11,790", images: [r2_1], lWidth: "52.00mm", model: "CK21139-X" },
  { id: "13", name: "Calvin Klein 2152I-Elite", size: "Large", price: "8,590", oldPrice: "7,090", images: [r1_1], lWidth: "56.00mm", model: "CK2152I-E" },
  { id: "14", name: "Calvin Klein 22508-Pro", size: "Medium", price: "8,590", oldPrice: "9,590", images: [r2_1], lWidth: "54.00mm", model: "CK22508-P" },
  { id: "15", name: "Calvin Klein 22564LBI-S", size: "Small", price: "7,490", oldPrice: "8,290", images: [r1_1], lWidth: "52.00mm", model: "CK22564-S" },
  { id: "16", name: "Calvin Klein 22565LBI-R", size: "Large", price: "7,390", oldPrice: "8,290", images: [r2_1], lWidth: "55.00mm", model: "CK22565-R" },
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

const RimlessProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const product = allProducts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product)
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        <h2>Product Not Found!</h2>
        <Link to="/eyeglasses/rimless">Back to Collection</Link>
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
        <Link to="/eyeglasses/rimless">Rimless Eyeglasses</Link> /{" "}
        <span>{product.name}</span>
      </div>

      <div className="pd-content">
        <div className="pd-image-grid">
          {product.images.map((img, i) => (
            <div key={i} className="pd-image-item">
              <img src={img} alt={`${product.name} view ${i + 1}`} />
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

      {/* Related Products Section */}
      <div className="related-section">
        <div className="related-header">
          <h2>Related Products</h2>
          <p>You might also like these styles</p>
        </div>

        <div className="related-carousel-wrapper" style={{ position: "relative" }}>
          <button className="nav-btn-round prev" onClick={() => handleScroll("left")}>
            <FiChevronLeft />
          </button>

          {/* Inline styles used to hide scrollbar */}
          <div 
            className="related-grid" 
            ref={scrollRef}
            style={{
                display: "flex",
                overflowX: "auto",
                scrollBehavior: "smooth",
                gap: "20px",
                padding: "10px",
                scrollbarWidth: "none", // For Firefox
                msOverflowStyle: "none", // For IE/Edge
            }}
          >
            {/* Inner div to hide scrollbar for Chrome/Safari */}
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
                style={{ minWidth: "280px" }}
                onClick={() => navigate(`/product/rimless/${item.id}`)}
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

export default RimlessProductDetail;