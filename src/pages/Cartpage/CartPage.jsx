import React, { useEffect } from "react";
import "./CartPage.scss";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { formatPrice } from "../../utils/helpers"; // Agar helper hai to use karein
import {
  removeFromCart,
  toggleCartQty,
  clearCart,
  getCartTotal,
} from "../../store/cartSlice";

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    data: cartItems,
    totalAmount,
    deliveryCharge,
  } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cartItems, dispatch]);

  const handleCheckout = () => {
    const newOrder = {
      id: new Date().getTime().toString(), // Unique ID
      date: new Date().toLocaleDateString(),
      items: cartItems,
      totalAmount: totalAmount + deliveryCharge,
      status: "Delivered",
    };

    // Purani history lo aur naya order add karo
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem(
      "orders",
      JSON.stringify([newOrder, ...existingOrders])
    );

    // Cart khali karo aur redirect kar do
    dispatch(clearCart());
    alert("Order Placed Successfully!"); // Aap yahan modal bhi dikha sakte hain
    navigate("/orders"); // Order History page par bhej do
  };

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center empty-cart-wrapper">
        <div className="empty-cart">
          <i className="fas fa-shopping-bag mb-4"></i>
          <h3>Your cart is feeling light!</h3>
          <Link to="/" className="btn-shop-now">
            Go Shopping Now
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center empty-cart-wrapper">
        <div className="empty-cart">
          <i className="fas fa-shopping-bag mb-4"></i>
          <h3>Your cart is feeling light!</h3>
          <p className="text-muted">Add some items to make it happy.</p>
          <Link to="/" className="btn-shop-now">
            Go Shopping Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-new bg-ghost-white py-5">
      <div className="container">
        <h2 className="page-title mb-4">
          My Shopping Cart ({cartItems.length})
        </h2>

        <div className="cart-content-grid">
          {/* Left Side: Cart Items */}
          <div className="cart-left">
            <div className="items-container">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-card">
                  <div className="cart-card-img">
                    <img src={item.images[0]} alt={item.title} />
                  </div>
                  <div className="cart-card-info">
                    <div className="info-top">
                      <h4 className="item-title">{item.title}</h4>
                      <button
                        className="remove-btn"
                        onClick={() => dispatch(removeFromCart(item.id))}
                      >
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                    <p className="item-category text-muted">{item.category}</p>
                    <div className="info-bottom">
                      <div className="qty-picker">
                        <button
                          onClick={() =>
                            dispatch(
                              toggleCartQty({ id: item.id, type: "DEC" })
                            )
                          }
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() =>
                            dispatch(
                              toggleCartQty({ id: item.id, type: "INC" })
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                      <div className="price-tag">
                        <span className="unit-price">${item.price}</span>
                        <p>
                          Item Total price:{" "}
                          <span className="total-price-item">
                            ${item.totalPrice}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              className="clear-all-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Shopping Cart
            </button>
          </div>

          {/* Right Side: Order Summary (Sticky) */}
          <div className="cart-right">
            <div className="order-summary-card">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping Fee</span>
                <span>${deliveryCharge.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Grand Total</span>
                <span>${(totalAmount + deliveryCharge).toFixed(2)}</span>
              </div>
              <button className="checkout-btn-main" onClick={handleCheckout}>Proceed to Checkout</button>
              <div className="secure-text">
                <i className="fas fa-shield-alt"></i> 100% Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
