import React, { useState } from 'react';
import './Checkout.css'; // ફાઇલ એક જ ફોલ્ડરમાં હોવાથી સીધું import
import { FiMinus, FiPlus, FiTrash2, FiShoppingCart } from 'react-icons/fi';
import men1 from "../../Images/Eyeglasses/men1.png";

const Checkout = () => {
    // ટેસ્ટિંગ માટે: જો આ array ખાલી [] હશે તો Empty Cart દેખાશે
    // જો આમાં ડેટા હશે તો Review Order દેખાશે
    const [cartItems, setCartItems] = useState([
        { id: 1, name: 'Calvin Klein 21139TLBI/ Frame', price: 10590, color: 'Brown', qty: 1 }
    ]);

    const steps = [
        { id: 1, label: 'Review Cart', active: true },
        { id: 2, label: 'Shipping Details', active: false },
        { id: 3, label: 'Payment', active: false },
    ];

    return (
        <div className="checkout-container">
            {/* Stepper Section */}
            <div className="stepper-wrapper">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="step-item">
                            <div className={`step-number ${step.active ? 'active' : ''}`}>{step.id}</div>
                            <span className={`step-label ${step.active ? 'active-text' : ''}`}>{step.label}</span>
                        </div>
                        {index !== steps.length - 1 && <div className="step-line"></div>}
                    </React.Fragment>
                ))}
            </div>

            <div className="checkout-main-area">
                {cartItems.length > 0 ? (
                    /* --- IMAGE 1: Review Order View --- */
                    <div className="checkout-main-content">
                        <div className="checkout-left-section">
                            <h2 className="section-title">Review Your Order</h2>
                            <p className="item-count-text">{cartItems.length} item(s) in your cart</p>
                            <div className="cart-product-card">
                                <div className="product-img-box">
                                    <img src={men1} alt="Product" />
                                </div>
                                <div className="product-info-box">
                                    <h3 className="product-title">{cartItems[0].name}</h3>
                                    <p className="product-meta">Color: {cartItems[0].color}</p>
                                    <div className="price-info">
                                        <span>Frame Price: ₹{cartItems[0].price}</span>
                                        <span>Lens Price: ₹0.00</span>
                                    </div>
                                </div>
                                <div className="product-actions-box">
                                    <div className="qty-controller">
                                        <button className="qty-btn"><FiMinus /></button>
                                        <span className="qty-val">{cartItems[0].qty}</span>
                                        <button className="qty-btn"><FiPlus /></button>
                                    </div>
                                    <p className="item-total-price">₹{cartItems[0].price}</p>
                                    <button className="remove-item-btn" onClick={() => setCartItems([])}>
                                        <FiTrash2 /> Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="checkout-right-section">
                            <div className="order-summary-card">
                                <h2 className="summary-title">Order Summary</h2>
                                <div className="summary-row"><span>Subtotal</span><span>₹10,590.00</span></div>
                                <div className="summary-row"><span>Delivery Charges</span><span className="free-delivery">FREE</span></div>
                                <div className="promo-banner">Congratulations! You qualify for FREE shipping.</div>
                                <hr />
                                <div className="summary-row total-row"><span>Total</span><span>₹10,590.00</span></div>
                                <button className="checkout-continue-btn">CONTINUE</button>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* --- IMAGE 2: Empty Cart View --- */
                    <div className="empty-cart-box">
                        <FiShoppingCart size={80} color="#ccc" />
                        <h2>Your cart is empty</h2>
                        <p>Add some products to your cart to continue with checkout.</p>
                        <button className="continue-shopping-btn" onClick={() => window.location.href='/'}>
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checkout;