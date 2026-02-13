import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Clubmaster Image Imports (1 to 4) ---
import cm1 from "../../Images/Eyeglasses/Clubmasterpro1.png";
import cm2 from "../../Images/Eyeglasses/Clubmasterpro2.png";
import cm3 from "../../Images/Eyeglasses/Clubmasterpro3.png";
import cm4 from "../../Images/Eyeglasses/Clubmasterpro4.png";

const baseSpecs = {
  shape: "Clubmaster",
  frameType: "Half Rim",
  bridgeWidth: "18.00mm",
  templeLength: "145.00mm",
  category: "Clubmaster Eyeglasses",
  warranty: "1 Year",
  material: "Premium Acetate & Metal",
};

// ફક્ત 1 ID માટેનો ડેટા
const allProducts = [
  { 
    id: "1", 
    name: "Calvin Klein Clubmaster Classic", 
    size: "Medium", 
    price: "9,990", 
    oldPrice: "11,490", 
    images: [cm1, cm2, cm3, cm4], // ચારેય ઈમેજ અહીં સેટ કરી છે
    lWidth: "54.00mm", 
    model: "CK-CM-01" 
  },
].map((p) => ({
  ...p,
  brand: "CALVIN KLEIN",
  discount: "15% OFF",
  specs: {
    ...baseSpecs,
    lensWidth: p.lWidth,
    frameSize: p.size,
    model: p.model,
  },
}));

// Related products માટે ડેમી ડેટા (જો તમારી પાસે બીજી ક્લબમાસ્ટર આઈટમ હોય તો અહીં ઉમેરી શકો)
const relatedProducts = [
    { id: "101", name: "Modern Clubmaster", price: "8,500", oldPrice: "9,500", img: cm1 },
    { id: "102", name: "Vintage Browline", price: "7,900", oldPrice: "8,900", img: cm2 },
];

const ClubmasterProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  // ડેટા મેચિંગ
  const product = allProducts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product)
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        <h2>Product Not Found!</h2>
        <Link to="/eyeglasses/clubmaster">Back to Collection</Link>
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
        <Link to="/eyeglasses/clubmaster">Clubmaster Eyeglasses</Link> /{" "}
        <span>{product.name}</span>
      </div>

      <div className="pd-content">
        {/* Image Grid - અહીં તમારી 4 ઈમેજ દેખાશે */}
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
          <p>You might also like these browline styles</p>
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

            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="related-card"
                style={{ minWidth: "280px", cursor: "pointer" }}
                onClick={() => navigate(`/product/clubmaster/1`)} // અહીં ID 1 પર જ રિડાયરેક્ટ થશે
              >
                <div className="related-img-box">
                  <img src={item.img} alt={item.name} />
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

export default ClubmasterProductDetail;