import React, { useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi"; 
import "./MenProductDetail1.css";

// --- મેઈન પ્રોડક્ટ ઈમેજીસ ---
import menpro2_1 from "../../Images/Eyeglasses/menpro2_1.png";
import menpro2_2 from "../../Images/Eyeglasses/menpro2_2.png";
import menpro2_3 from "../../Images/Eyeglasses/menpro2_3.png";
import menpro2_4 from "../../Images/Eyeglasses/menpro2_4.png";
import menpro2_5 from "../../Images/Eyeglasses/menpro2_5.png";

// --- Related Products ઈમેજીસ ---
import MenRelatedProducts1 from "../../Images/Eyeglasses/MenRelatedProducts1.png";
import MenRelatedProducts2 from "../../Images/Eyeglasses/MenRelatedProducts2.png";
import MenRelatedProducts3 from "../../Images/Eyeglasses/MenRelatedProducts3.png";
import MenRelatedProducts4 from "../../Images/Eyeglasses/MenRelatedProducts4.png";
import MenRelatedProducts5 from "../../Images/Eyeglasses/MenRelatedProducts5.png";
import MenRelatedProducts6 from "../../Images/Eyeglasses/MenRelatedProducts6.png";

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const scrollRef = useRef(null);

    // --- પ્રોડક્ટ્સનો ડેટાબેઝ (તમારી લિસ્ટ મુજબ અહીં વધારી શકાય) ---
    const allProducts = [
        {
            id: "1", // Calvin Klein 21139TLBI માટે
            brand: "Calvin Klein",
            name: "Calvin Klein 21139TLBI",
            size: "Large",
            price: "10,590",
            oldPrice: "11,790",
            discount: "10% OFF",
            images: [menpro2_1, menpro2_2, menpro2_3], // અહીં તેની સાચી ઈમેજીસ મુકવી
            specs: {
                material: "Titanium", shape: "Rectangle", frameType: "Full Rim",
                lensWidth: "54.00mm", bridgeWidth: "18.00mm", brand: "Calvin Klein"
            }
        },
        {
            id: "2", // Calvin Klein 22508 માટે (જે બોક્સ કર્યું છે તે)
            brand: "Calvin Klein",
            name: "Calvin Klein 22508",
            size: "Large",
            price: "8,590",
            oldPrice: "9,590",
            discount: "10% OFF",
            images: [menpro2_1, menpro2_2, menpro2_3, menpro2_4, menpro2_5],
            specs: {
                material: "Titanium", shape: "Rectangle", frameType: "Full Rim",
                lensWidth: "54.00mm", bridgeWidth: "18.00mm", templeLength: "145.00mm",
                brand: "Calvin Klein", category: "eyeglasses", model: "CK22508-014", warranty: "1 Year"
            }
        }
    ];

    // URL ની id મુજબ પ્રોડક્ટ ફિલ્ટર કરો (જો ના મળે તો પહેલી પ્રોડક્ટ બતાવો)
    const product = allProducts.find((p) => p.id === id) || allProducts[0];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]); // જ્યારે ID બદલાય ત્યારે પેજ ટોપ પર જાય

    // સ્લાઈડર લોજિક
    const handleScroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = scrollRef.current.clientWidth; 
            if (direction === "left") {
                scrollRef.current.scrollLeft -= scrollAmount;
            } else {
                scrollRef.current.scrollLeft += scrollAmount;
            }
        }
    };

    const relatedProducts = [
        { id: 101, name: "CK Style 1", price: "8790", oldPrice: "9790", img: MenRelatedProducts1 },
        { id: 102, name: "CK Style 2", price: "8590", oldPrice: "9590", img: MenRelatedProducts2 },
        { id: 103, name: "CK Style 3", price: "7490", oldPrice: "8390", img: MenRelatedProducts3 },
        { id: 104, name: "CK Style 4", price: "9200", oldPrice: "10200", img: MenRelatedProducts4 },
        { id: 105, name: "CK Style 5", price: "9500", oldPrice: "10500", img: MenRelatedProducts5 },
        { id: 106, name: "CK Style 6", price: "9500", oldPrice: "10500", img: MenRelatedProducts6 },
    ];

    return (
        <div className="pd-container">
            <div className="pd-breadcrumb">
                <Link to="/">Home</Link> / <Link to="/eyeglasses/men">Eyeglasses</Link> / <span>{product.name}</span>
            </div>

            <div className="pd-content">
                <div className="pd-image-grid">
                    {product.images.map((img, index) => (
                        <div key={index} className="pd-image-item">
                            <img src={img} alt={`main-${index}`} />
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

                    <button className="pd-add-to-cart" onClick={() => navigate("/checkout")}>ADD TO CART</button>

                    <div className="pd-spec-container">
                        <h3>Specifications</h3>
                        <div className="pd-spec-grid">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div className="spec-row" key={key}>
                                    <span className="spec-key">{key}</span>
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

                <div className="related-carousel-wrapper">
                    <button className="nav-btn-round prev" onClick={() => handleScroll("left")}>
                        <FiChevronLeft />
                    </button>
                    
                    <div className="related-grid" ref={scrollRef}>
                        {relatedProducts.map((item) => (
                            <div key={item.id} className="related-card" onClick={() => navigate(`/product/${item.id}`)}>
                                <div className="related-img-box">
                                    <img src={item.img} alt={item.name} />
                                </div>
                                <div className="related-info">
                                    <h4 className="related-name">{item.name}</h4>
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

export default ProductDetail;