import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./MenProductDetail.css";

import men1 from "../../Images/Eyeglasses/menproduct1.png";

import menpro2_1 from "../../Images/Eyeglasses/menpro2-1.png";
import menpro2_2 from "../../Images/Eyeglasses/menpro2-2.png";
import menpro2_3 from "../../Images/Eyeglasses/menpro2-3.png";
import menpro2_4 from "../../Images/Eyeglasses/menpro2-4.png";
import menpro2_5 from "../../Images/Eyeglasses/menpro2-5.png";

import menpro3_1 from "../../Images/Eyeglasses/menpro3-1.png";
import menpro4_1 from "../../Images/Eyeglasses/menpro4-1.png";
import menpro5_1 from "../../Images/Eyeglasses/menpro5-1.png";
import menpro6_1 from "../../Images/Eyeglasses/menpro6-1.png";
import menpro7_1 from "../../Images/Eyeglasses/menpro7-1.png";
import menpro8_1 from "../../Images/Eyeglasses/menpro8-1.png";

import menpro9_1 from "../../Images/Eyeglasses/menpro9-1.png";
import menpro9_2 from "../../Images/Eyeglasses/menpro9-2.png";
import menpro9_3 from "../../Images/Eyeglasses/menpro9-3.png";
import menpro9_4 from "../../Images/Eyeglasses/menpro9-4.png";
import menpro9_5 from "../../Images/Eyeglasses/menpro9-5.png";

import menpro10_1 from "../../Images/Eyeglasses/menpro10-1.png";
import menpro10_2 from "../../Images/Eyeglasses/menpro10-2.png";
import menpro10_3 from "../../Images/Eyeglasses/menpro10-3.png";
import menpro10_4 from "../../Images/Eyeglasses/menpro10-4.png";
import menpro10_5 from "../../Images/Eyeglasses/menpro10-5.png";

import menpro11_1 from "../../Images/Eyeglasses/menpro11-1.png";
import menpro11_2 from "../../Images/Eyeglasses/menpro11-2.png";
import menpro11_3 from "../../Images/Eyeglasses/menpro11-3.png";

import menpro12_1 from "../../Images/Eyeglasses/menpro12-1.png";
import menpro12_2 from "../../Images/Eyeglasses/menpro12-2.png";
import menpro12_3 from "../../Images/Eyeglasses/menpro12-3.png";
import menpro12_4 from "../../Images/Eyeglasses/menpro12-4.png";
import menpro12_5 from "../../Images/Eyeglasses/menpro12-5.png";

import menpro13_1 from "../../Images/Eyeglasses/menpro13-1.png";
import menpro13_2 from "../../Images/Eyeglasses/menpro13-2.png";
import menpro13_3 from "../../Images/Eyeglasses/menpro13-3.png";
import menpro13_4 from "../../Images/Eyeglasses/menpro13-4.png";
import menpro13_5 from "../../Images/Eyeglasses/menpro13-5.png";

import menpro14_1 from "../../Images/Eyeglasses/menpro14-1.png";
import menpro14_2 from "../../Images/Eyeglasses/menpro14-2.png";
import menpro14_3 from "../../Images/Eyeglasses/menpro14-3.png";
import menpro14_4 from "../../Images/Eyeglasses/menpro14-4.png";
import menpro14_5 from "../../Images/Eyeglasses/menpro14-5.png";

import menpro15_1 from "../../Images/Eyeglasses/menpro15-1.png";
import menpro15_2 from "../../Images/Eyeglasses/menpro15-2.png";
import menpro15_3 from "../../Images/Eyeglasses/menpro15-3.png";
import menpro15_4 from "../../Images/Eyeglasses/menpro15-4.png";
import menpro15_5 from "../../Images/Eyeglasses/menpro15-5.png";

import menpro16_1 from "../../Images/Eyeglasses/menpro16-1.png";
import menpro16_2 from "../../Images/Eyeglasses/menpro16-2.png";
import menpro16_3 from "../../Images/Eyeglasses/menpro16-3.png";
import menpro16_4 from "../../Images/Eyeglasses/menpro16-4.png";
import menpro16_5 from "../../Images/Eyeglasses/menpro16-5.png";

// Related Products
import MenRelatedProducts1 from "../../Images/Eyeglasses/MenRelatedProducts1.png";
import MenRelatedProducts2 from "../../Images/Eyeglasses/MenRelatedProducts2.png";
import MenRelatedProducts3 from "../../Images/Eyeglasses/MenRelatedProducts3.png";
import MenRelatedProducts4 from "../../Images/Eyeglasses/MenRelatedProducts4.png";
import MenRelatedProducts5 from "../../Images/Eyeglasses/MenRelatedProducts5.png";
import MenRelatedProducts6 from "../../Images/Eyeglasses/MenRelatedProducts6.png";

const baseSpecs = {
    shape: "Rectangle",
    frameType: "Full Rim",
    lensWidth: "55.00mm",
    bridgeWidth: "18.00mm",
    templeLength: "145.00mm",
    category: "eyeglasses",
    frameSize: "Large",
    warranty: "1 Year",
};

const allProducts = [
    {
        id: "1",
        brand: "Calvin Klein",
        name: "CK Model 1",
        size: "Large",
        price: "10,590",
        oldPrice: "11,790",
        discount: "10% OFF",
        images: [men1, men1, men1],
        specs: { ...baseSpecs, material: "Titanium", model: "CK01" },
    },
    {
        id: "2",
        brand: "Calvin Klein",
        name: "CK Model 2",
        size: "Large",
        price: "8,590",
        oldPrice: "9,590",
        discount: "10% OFF",
        images: [menpro2_1, menpro2_2, menpro2_3, menpro2_4, menpro2_5],
        specs: { ...baseSpecs, material: "Acetate", model: "CK02" },
    },
    {
        id: "3",
        brand: "Calvin Klein",
        name: "CK Model 3",
        size: "Medium",
        price: "9,200",
        oldPrice: "10,500",
        discount: "12% OFF",
        images: [menpro3_1],
        specs: { ...baseSpecs, material: "Metal", model: "CK03" },
    },
    {
        id: "4",
        brand: "Calvin Klein",
        name: "CK Model 4",
        size: "Large",
        price: "7,800",
        oldPrice: "8,900",
        discount: "12% OFF",
        images: [menpro4_1],
        specs: { ...baseSpecs, material: "Plastic", model: "CK04" },
    },
    {
        id: "5",
        brand: "Calvin Klein",
        name: "CK Model 5",
        size: "Medium",
        price: "11,000",
        oldPrice: "12,500",
        discount: "12% OFF",
        images: [menpro5_1],
        specs: { ...baseSpecs, material: "Titanium", model: "CK05" },
    },
    {
        id: "6",
        brand: "Calvin Klein",
        name: "CK Model 6",
        size: "Large",
        price: "6,500",
        oldPrice: "7,500",
        discount: "13% OFF",
        images: [menpro6_1],
        specs: { ...baseSpecs, material: "Acetate", model: "CK06" },
    },
    {
        id: "7",
        brand: "Calvin Klein",
        name: "CK Model 7",
        size: "Medium",
        price: "8,990",
        oldPrice: "9,990",
        discount: "10% OFF",
        images: [menpro7_1],
        specs: { ...baseSpecs, material: "Metal", model: "CK07" },
    },
    {
        id: "8",
        brand: "Calvin Klein",
        name: "CK Model 8",
        size: "Large",
        price: "9,500",
        oldPrice: "10,800",
        discount: "12% OFF",
        images: [menpro8_1],
        specs: { ...baseSpecs, material: "Acetate", model: "CK08" },
    },
    {
        id: "9",
        brand: "Calvin Klein",
        name: "CK Model 9",
        size: "Large",
        price: "10,590",
        oldPrice: "12,190",
        discount: "13% OFF",
        images: [menpro9_1, menpro9_2, menpro9_3, menpro9_4, menpro9_5],
        specs: { ...baseSpecs, material: "Acetate", model: "CK09" },
    },
    {
        id: "10",
        brand: "Calvin Klein",
        name: "CK Model 10",
        size: "Large",
        price: "10,890",
        oldPrice: "12,490",
        discount: "13% OFF",
        images: [menpro10_1, menpro10_2, menpro10_3, menpro10_4, menpro10_5],
        specs: { ...baseSpecs, material: "Acetate", model: "CK10" },
    },
    {
        id: "11",
        brand: "Calvin Klein",
        name: "CK Model 11",
        size: "Large",
        price: "11,190",
        oldPrice: "12,790",
        discount: "13% OFF",
        images: [menpro11_1, menpro11_2, menpro11_3],
        specs: { ...baseSpecs, material: "Acetate", model: "CK11" },
    },
    {
        id: "12",
        brand: "Calvin Klein",
        name: "CK Model 12",
        size: "Large",
        price: "11,490",
        oldPrice: "12,990",
        discount: "11% OFF",
        images: [menpro12_1, menpro12_2, menpro12_3, menpro12_4, menpro12_5],
        specs: { ...baseSpecs, material: "Metal", model: "CK12" },
    },
    {
        id: "13",
        brand: "Calvin Klein",
        name: "CK Model 13",
        size: "Large",
        price: "11,790",
        oldPrice: "13,290",
        discount: "11% OFF",
        images: [menpro13_1, menpro13_2, menpro13_3, menpro13_4, menpro13_5],
        specs: { ...baseSpecs, material: "Acetate", model: "CK13" },
    },
    {
        id: "14",
        brand: "Calvin Klein",
        name: "CK Model 14",
        size: "Large",
        price: "12,190",
        oldPrice: "13,590",
        discount: "10% OFF",
        images: [menpro14_1, menpro14_2, menpro14_3, menpro14_4, menpro14_5],
        specs: { ...baseSpecs, material: "Titanium", model: "CK14" },
    },
    {
        id: "15",
        brand: "Calvin Klein",
        name: "CK Model 15",
        size: "Large",
        price: "12,490",
        oldPrice: "13,890",
        discount: "10% OFF",
        images: [menpro15_1, menpro15_2, menpro15_3, menpro15_4, menpro15_5],
        specs: { ...baseSpecs, material: "Acetate", model: "CK15" },
    },
    {
        id: "16",
        brand: "Calvin Klein",
        name: "CK Model 16",
        size: "Large",
        price: "12,990",
        oldPrice: "14,500",
        discount: "10% OFF",
        images: [menpro16_1, menpro16_2, menpro16_3, menpro16_4, menpro16_5],
        specs: { ...baseSpecs, material: "Metal", model: "CK16" },
    },
];

const relatedProducts = [
    {
        id: "101",
        name: "CK Style 1",
        price: "8790",
        oldPrice: "9790",
        img: MenRelatedProducts1,
    },
    {
        id: "102",
        name: "CK Style 2",
        price: "8590",
        oldPrice: "9590",
        img: MenRelatedProducts2,
    },
    {
        id: "103",
        name: "CK Style 3",
        price: "7490",
        oldPrice: "8390",
        img: MenRelatedProducts3,
    },
    {
        id: "104",
        name: "CK Style 4",
        price: "8200",
        oldPrice: "9200",
        img: MenRelatedProducts4,
    },
    {
        id: "105",
        name: "CK Style 5",
        price: "7990",
        oldPrice: "8990",
        img: MenRelatedProducts5,
    },
    {
        id: "106",
        name: "CK Style 6",
        price: "9100",
        oldPrice: "10100",
        img: MenRelatedProducts6,
    },
];

const UnisexProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const scrollRef = useRef(null);

    const product = allProducts.find((p) => p.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return (
            <div style={{ padding: "100px", textAlign: "center" }}>
                Product Not Found!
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
                <Link to="/">Home</Link> / <Link to="/eyeglasses/men">Unisex Eyeglasses</Link>{" "}
                / <span>{product.name}</span>
            </div>

            <div className="pd-content">
                <div className="pd-image-grid">
                    {product.images.map((img, i) => (
                        <div key={i} className="pd-image-item">
                            <img src={img} alt={`Product view ${i + 1}`} />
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
                    >
                        ADD TO CART
                    </button>

                    <div className="pd-spec-container">
                        <h3>Specifications</h3>
                        <div className="pd-spec-grid">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div className="spec-row" key={key}>
                                    <span
                                        className="spec-key"
                                        style={{ textTransform: "capitalize" }}
                                    >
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
                                    navigate(`/product/${nextId}`);
                                }}
                            >
                                <div
                                    className="related-img-box"
                                    style={{
                                        background: "#f9f9f9",
                                        padding: "10px",
                                        borderRadius: "8px",
                                    }}
                                >
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        style={{ width: "100%", height: "auto" }}
                                    />
                                </div>
                                <div className="related-info" style={{ marginTop: "10px" }}>
                                    <h4
                                        className="related-name"
                                        style={{ fontSize: "14px", color: "#333" }}
                                    >
                                        {item.name}
                                    </h4>
                                    <div className="rel-prices">
                                        <span className="curr-p" style={{ fontWeight: "bold" }}>
                                            ₹{item.price}
                                        </span>
                                        <span
                                            className="old-p"
                                            style={{
                                                textDecoration: "line-through",
                                                marginLeft: "10px",
                                                color: "gray",
                                                fontSize: "12px",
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

export default UnisexProductDetail;
