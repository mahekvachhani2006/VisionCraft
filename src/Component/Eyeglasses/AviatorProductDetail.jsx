import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Aviator Image Imports (Aviator1 to Aviator7) ---
import av1 from "../../Images/Eyeglasses/Aviator1.png";
import av2 from "../../Images/Eyeglasses/Aviator2.png";
import av3 from "../../Images/Eyeglasses/Aviator3.png";
import av4 from "../../Images/Eyeglasses/Aviator4.png";
import av5 from "../../Images/Eyeglasses/Aviator5.png";
import av6 from "../../Images/Eyeglasses/Aviator6.png";
import av7 from "../../Images/Eyeglasses/Aviator7.png";

const baseSpecs = {
  shape: "Aviator",
  frameType: "Full Rim",
  bridgeWidth: "16.00mm",
  templeLength: "140.00mm",
  category: "Aviator Eyeglasses",
  warranty: "1 Year",
  material: "Premium Metal",
};

const allProducts = [
  { id: "1", name: "Calvin Klein 20530", size: "Large", price: "8,490", oldPrice: "9,490", images: [av1], lWidth: "58.00mm", model: "CK20530" },
  { id: "2", name: "Calvin Klein 21139TLBI", size: "Medium", price: "10,590", oldPrice: "11,790", images: [av2], lWidth: "56.00mm", model: "CK21139" },
  { id: "3", name: "Calvin Klein 2152I", size: "Large", price: "8,590", oldPrice: "7,090", images: [av3], lWidth: "57.00mm", model: "CK2152I" },
  { id: "4", name: "Calvin Klein 22508", size: "Large", price: "8,590", oldPrice: "9,590", images: [av4], lWidth: "58.00mm", model: "CK22508" },
  { id: "5", name: "Calvin Klein 22564LBI", size: "Medium", price: "7,490", oldPrice: "8,290", images: [av5], lWidth: "55.00mm", model: "CK22564" },
  { id: "6", name: "Calvin Klein 22565LBI", size: "Small", price: "7,390", oldPrice: "8,290", images: [av6], lWidth: "54.00mm", model: "CK22565" },
  { id: "7", name: "Calvin Klein 22565LBI", size: "Medium", price: "7,390", oldPrice: "8,250", images: [av7], lWidth: "56.00mm", model: "CK22565-B" },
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

const AviatorProductDetail = () => {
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
        <Link to="/eyeglasses/aviator">Back to Collection</Link>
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
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <Link to="/eyeglasses/aviator">Aviator Eyeglasses</Link> /{" "}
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
                onClick={() => navigate(`/product/aviator/${item.id}`)}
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

export default AviatorProductDetail;