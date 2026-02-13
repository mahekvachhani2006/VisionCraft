import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// Vite dynamic import logic: 'src/Images/Eyeglasses/' ફોલ્ડરમાંથી બધી png ફાઇલો લાવશે.
const allImages = import.meta.glob("../../Images/Eyeglasses/*.png", { eager: true });

const baseSpecs = {
  shape: "Oversized",
  frameType: "Full Rim",
  bridgeWidth: "18.00mm",
  templeLength: "145.00mm",
  category: "Oversized Eyeglasses",
  warranty: "1 Year",
  material: "High-Quality Acetate",
};

// 1 થી 10 Oversized Products જનરેટ કરવા માટેનું લોજિક
const allOversizedProducts = Array.from({ length: 10 }, (_, i) => {
  const productId = i + 1;
  const productImages = [];

  // દરેક પ્રોડક્ટ માટે 1 થી 5 ઈમેજ (Oversizedpro1.png થી Oversizedpro5.png)
  // જો તમારી પાસે દરેક પ્રોડક્ટની અલગ ઈમેજ હોય તો તમે લોજિક બદલી શકો છો, 
  // અત્યારે આ Oversizedpro1 થી Oversizedpro5 ને લૂપમાં લેશે.
  for (let imgNum = 1; imgNum <= 5; imgNum++) {
    const path = `../../Images/Eyeglasses/Oversizedpro${imgNum}.png`;
    if (allImages[path]) {
      productImages.push(allImages[path].default || allImages[path]);
    }
  }

  return {
    id: productId.toString(),
    brand: "RAY-BAN",
    name: `Oversized Trend Model ${productId}`,
    size: "Extra Large",
    price: (9000 + (i * 150)).toLocaleString(),
    oldPrice: (10500 + (i * 150)).toLocaleString(),
    discount: "15% OFF",
    images: productImages.length > 0 ? productImages : ["https://via.placeholder.com/400"],
    specs: {
      ...baseSpecs,
      lensWidth: "58.00mm",
      frameSize: "Extra Large",
      model: `OVZ-TRND-${productId.toString().padStart(2, '0')}`,
    },
  };
});

const OversizedProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const product = allOversizedProducts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        <h2>Product Not Found!</h2>
        <Link to="/eyeglasses/oversized">Back to Collection</Link>
      </div>
    );
  }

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
        <Link to="/eyeglasses/oversized">Oversized Eyeglasses</Link> /{" "}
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
          <p>More Oversized Styles</p>
        </div>

        <div className="related-carousel-wrapper" style={{ position: "relative" }}>
          <button className="nav-btn-round prev" onClick={() => handleScroll("left")}>
            <FiChevronLeft />
          </button>

          <div className="related-grid" ref={scrollRef} style={{ display: "flex", overflowX: "auto", scrollBehavior: "smooth", gap: "20px", padding: "10px", scrollbarWidth: "none" }}>
            {allOversizedProducts.filter(p => p.id !== id).map((item) => (
              <div
                key={item.id}
                className="related-card"
                style={{ minWidth: "280px", cursor: "pointer" }}
                onClick={() => navigate(`/product/oversized/${item.id}`)}
              >
                <div className="related-img-box">
                  <img src={item.images[0]} alt={item.name} />
                </div>
                <div className="related-info">
                  <h4>{item.name}</h4>
                  <div className="rel-prices">
                    <span className="curr-p">₹{item.price}</span>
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

export default OversizedProductDetail;