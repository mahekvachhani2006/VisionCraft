import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

// --- Images Import Logic ---
// Vite ma dynamic images mate 'require' na badle aa best rit chhe.
// Aa automatic 'src/Images/Eyeglasses/' folder mathi badhi images lai leshe.
const images = import.meta.glob("../../Images/Eyeglasses/*.png", { eager: true });

const baseSpecs = {
    shape: "Cat Eye",
    frameType: "Full Rim",
    lensWidth: "53.00mm",
    bridgeWidth: "17.00mm",
    templeLength: "140.00mm",
    category: "eyeglasses",
    frameSize: "Medium",
    warranty: "1 Year",
};

// 1 thi 32 Products nu Array Logic
const allCatEyeProducts = Array.from({ length: 32 }, (_, i) => {
    const productId = i + 1;
    const productImages = [];

    // 1 thi 5 images generate karva mate
    for (let imgNum = 1; imgNum <= 5; imgNum++) {
        const path = `../../Images/Eyeglasses/cateyepro${productId}-${imgNum}.png`;
        if (images[path]) {
            productImages.push(images[path].default || images[path]);
        }
    }

    return {
        id: productId.toString(),
        brand: "Lux Style",
        name: `Cat Eye Model ${productId}`,
        size: "Medium",
        price: (4500 + i * 100).toLocaleString(),
        oldPrice: (5500 + i * 100).toLocaleString(),
        discount: "15% OFF",
        images: productImages.length > 0 ? productImages : ["https://via.placeholder.com/400"],
        specs: { 
            ...baseSpecs, 
            material: productId % 2 === 0 ? "Acetate" : "Metal",
            model: `CE-2026-${productId.toString().padStart(2, '0')}` 
        },
    };
});

// Related Products Section
const relatedProducts = [
    { id: "101", name: "Classic CatEye", price: "4,500", oldPrice: "5,500", img: "/Images/Eyeglasses/MenRelatedProducts1.png" },
    { id: "102", name: "Bold CatEye", price: "4,800", oldPrice: "5,800", img: "/Images/Eyeglasses/MenRelatedProducts2.png" },
    { id: "103", name: "Slim CatEye", price: "4,200", oldPrice: "5,200", img: "/Images/Eyeglasses/MenRelatedProducts3.png" },
];

const CatEyeProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const scrollRef = useRef(null);

    const product = allCatEyeProducts.find((p) => p.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return (
            <div style={{ padding: "100px", textAlign: "center" }}>
                <h2>Product Not Found!</h2>
                <Link to="/">Go back to Home</Link>
            </div>
        );
    }

    const handleScroll = (direction) => {
        if (scrollRef.current) {
            const amount = 350;
            scrollRef.current.scrollLeft += direction === "left" ? -amount : amount;
        }
    };

    return (
        <div className="pd-container">
            <div className="pd-breadcrumb">
                <Link to="/">Home</Link> / <Link to="/eyeglasses/women">Cat Eye</Link>{" "}
                / <span>{product.name}</span>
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

                    <button className="pd-add-to-cart" onClick={() => navigate("/checkout")}>
                        ADD TO CART
                    </button>

                    <div className="pd-spec-container">
                        <h3>Specifications</h3>
                        <div className="pd-spec-grid">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div className="spec-row" key={key}>
                                    <span className="spec-key" style={{ textTransform: "capitalize" }}>
                                        {key.replace(/([A-Z])/g, " $1").trim()}
                                    </span>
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
                </div>
                <div className="related-carousel-wrapper" style={{ position: "relative", display: "flex", alignItems: "center" }}>
                    <button className="nav-btn-round prev" onClick={() => handleScroll("left")}><FiChevronLeft /></button>
                    <div className="related-grid" ref={scrollRef} style={{ display: "flex", overflowX: "hidden", scrollBehavior: "smooth", gap: "20px", padding: "10px" }}>
                        {relatedProducts.map((item) => (
                            <div key={item.id} className="related-card" style={{ minWidth: "280px", cursor: "pointer" }} 
                                 onClick={() => navigate(`/product/cateye/${Math.floor(Math.random() * 32) + 1}`)}>
                                <div className="related-img-box"><img src={item.img} alt={item.name} style={{ width: "100%" }} /></div>
                                <div className="related-info">
                                    <h4>{item.name}</h4>
                                    <p>₹{item.price}</p>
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

export default CatEyeProductDetail;