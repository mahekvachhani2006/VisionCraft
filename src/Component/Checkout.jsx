import React from 'react';
import '../Styling/Checkout.css';
import { FiShoppingCart } from 'react-icons/fi';

const Checkout = () => {
    const steps = [
        { id: 1, label: 'Review Cart', active: true },
        { id: 2, label: 'Shipping Details', active: false },
        { id: 3, label: 'Payment & Place Order', active: false },
        { id: 4, label: 'Order Summary', active: false },
    ];

    return (
        <div className="checkout-container">
            <h1 className="checkout-title">Checkout</h1>
            <p className="checkout-subtitle">Complete your order in a few simple steps</p>

            {/* Stepper Section */}
            <div className="stepper-wrapper">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="step-item">
                            <div className={`step-number ${step.active ? 'active' : ''}`}>
                                {step.id}
                            </div>
                            <span className={`step-label ${step.active ? 'active-text' : ''}`}>
                                {step.label}
                            </span>
                        </div>
                        {index !== steps.length - 1 && <div className="step-line"></div>}
                    </React.Fragment>
                ))}
            </div>

            {/* Empty Cart Card */}
            <div className="empty-cart-card">
                <div className="cart-icon-circle">
                    <FiShoppingCart size={50} color="#999" />
                </div>
                <h2 className="empty-msg-title">Your cart is empty</h2>
                <p className="empty-msg-text">Add some products to your cart to continue with checkout.</p>
                <button className="continue-btn" onClick={() => window.location.href = '/'}>
                    Continue Shopping
                </button>
            </div>

            {/* Bottom Navigation Buttons - નવી એડ કરેલી લાઈન્સ */}
            <div className="checkout-footer-btns">
                <button className="nav-btn previous-btn">Previous</button>
                <button className="nav-btn next-continue-btn">Continue</button>
            </div>
        </div>
    );
};

export default Checkout;