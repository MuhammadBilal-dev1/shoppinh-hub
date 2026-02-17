import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.scss"; // Design ke liye

const LoginPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      // LocalStorage mein data save karna
      localStorage.setItem("user", JSON.stringify({ name: formData.name }));
      
      // Seedha home page par bhej dena
      navigate("/");
      window.location.reload(); // Navbar update karne ke liye refresh zaroori hai
    }
  };

  return (
    <div className="login-page flex flex-center">
      <div className="login-card">
        <h2 className="text-regal-blue">Welcome to <span className="text-gold">ShoppingHub.</span></h2>
        <p>Please sign in to continue</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              placeholder="Enter your name" 
              required 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              required 
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <button type="submit" className="login-submit-btn">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;