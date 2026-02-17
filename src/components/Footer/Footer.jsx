import React from "react";
import "./Footer.scss";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer py-5 bg-regal-blue">
      <div className="container">
        <div className="footer-content text-white grid">
          {/* Brand Section */}
          <div className="footer-item">
            <Link to="/" className="navbar-brand text-uppercase fw-7 ls-1">
              <span className="text-gold">Shopping</span>Hub.
            </Link>
            <p className="footer-desc fs-14 mt-3">
              Your one-stop destination for the latest gadgets, fashion, and home essentials. 
              Quality products, delivered to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-item">
            <h4 className="footer-item-title text-uppercase ls-1">Information</h4>
            <ul className="footer-links mt-3">
              <li><Link to="/">Privacy Policy</Link></li>
              <li><Link to="/">Terms of Service</Link></li>
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/">Shipping Policy</Link></li>
            </ul>
          </div>

          {/* Categories Quick Links */}
          <div className="footer-item">
            <h4 className="footer-item-title text-uppercase ls-1">Categories</h4>
            <ul className="footer-links mt-3">
              <li><Link to="/">Smartphones</Link></li>
              <li><Link to="/">Laptops</Link></li>
              <li><Link to="/">Fragrances</Link></li>
              <li><Link to="/">Skincare</Link></li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="footer-item">
            <h4 className="footer-item-title text-uppercase ls-1">Contact Us</h4>
            <ul className="footer-contact mt-3 fs-14">
              <li><i className="fas fa-phone"></i> +92 123 456 7890</li>
              <li><i className="fas fa-envelope"></i> support@snapup.com</li>
              <div className="footer-socials mt-3 flex">
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-instagram"></i>
                <i className="fab fa-twitter"></i>
              </div>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bottom Bar */}
      <div className="footer-bottom mt-5 py-3 text-center border-top">
        <span className="fs-13 text-white">
          &copy; {new Date().getFullYear()} SnapUp. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;