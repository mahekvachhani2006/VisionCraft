import React, { useState } from 'react';
import '../Styling/SignInModal.css'; 
import LoginBanner from "../Images/SignInModal/Login.png";

const SignInModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('mobile');
  const [showPassword, setShowPassword] = useState(false);
  const [isForgot, setIsForgot] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-top" onClick={onClose}>&times;</button>
        
        <div className="modal-banner">
          <img src={LoginBanner} alt="Sign In Banner" />
        </div>

        <div className="modal-form-content">
          <h2 className="modal-title">Sign In</h2>
          
          <div className="modal-tabs">
            <button 
              className={`modal-tab ${activeTab === 'mobile' ? 'active' : ''}`}
              onClick={() => { setActiveTab('mobile'); setIsForgot(false); }}
            >
              Mobile + OTP
            </button>
            <button 
              className={`modal-tab ${activeTab === 'email' ? 'active' : ''}`}
              onClick={() => { setActiveTab('email'); setIsForgot(false); }}
            >
              Email + Password
            </button>
          </div>

          {isForgot ? (
            /* Forgot Password Section */
            <div className="form-fade-in">
              <h3 className="section-subtitle">Forgot Password</h3>
              <p className="section-desc">Enter your email address and we'll send you an OTP to reset your password.</p>
              <div className="modal-input-group">
                <input type="email" placeholder="Email*" className="modal-input" />
              </div>
              <button className="modal-submit-btn gray-btn">Send OTP</button>
              <div className="back-link">
                <span onClick={() => setIsForgot(false)}>Back to Login</span>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'mobile' ? (
                /* Mobile Tab Content */
                <div className="form-fade-in">
                  <div className="modal-input-group">
                    <span className="modal-prefix">+91</span>
                    <input type="text" placeholder="Mobile Number*" className="modal-input" />
                  </div>
                  <div className="modal-checkbox-group">
                    <input type="checkbox" id="wa-mobile" defaultChecked />
                    <label htmlFor="wa-mobile">Get updates on WhatsApp 📱</label>
                  </div>
                  <button className="modal-submit-btn gray-btn">Send OTP</button>
                </div>
              ) : (
                /* Email Tab Content (તમારી બીજી ઇમેજ મુજબ) */
                <div className="form-fade-in">
                  <div className="modal-input-group">
                    <input type="email" placeholder="Email*" className="modal-input" />
                  </div>
                  <div className="modal-input-group">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Password*" 
                      className="modal-input" 
                    />
                    <span className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? "👁️‍🗨️" : "👁️"}
                    </span>
                  </div>
                  
                  <div className="forgot-container">
                    <span className="forgot-text" onClick={() => setIsForgot(true)}>Forgot Password?</span>
                  </div>

                  <div className="modal-checkbox-group">
                    <input type="checkbox" id="wa-email" defaultChecked />
                    <label htmlFor="wa-email">Get updates on WhatsApp 📱</label>
                  </div>

                  <button className="modal-submit-btn gray-btn">Sign In</button>
                </div>
              )}
            </>
          )}

          <p className="modal-footer">
            Don't have an account? <span className="create-link">Create an Account</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInModal;