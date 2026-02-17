import React, { useEffect, useState } from "react";
import "./OrderHistory.scss";
import { Link } from "react-router-dom";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    // Sort orders: Latest first
    setOrders(savedOrders.reverse());
  }, []);

  if (orders.length === 0) {
    return (
      <div className="empty-orders-view">
        <div className="content">
          <div className="icon-circle"><i className="bi bi-bag-x"></i></div>
          <h2>No orders found</h2>
          <p>Seems like you haven't placed any orders yet.</p>
          <Link to="/" className="shop-link">Go to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-modern">
      <div className="container">
        <header className="page-header">
          <h1>Order History</h1>
          <p className="text-muted">{orders.length} purchases in total</p>
        </header>

        <div className="orders-stack">
          {orders.map((order) => (
            <div key={order.id} className="order-entry shadow-sm">
              <div className="order-summary-bar ">
                <div className="meta-left">
                  <span className="order-id">ID: {order.id.slice(-6).toUpperCase()}</span>
                  <span className="dot">•</span>
                  <span className="date">{order.date}</span>
                </div>
                <div className="meta-right">
                  {/* Status pill with dynamic class */}
                  <span className={`status-badge ${order.status?.toLowerCase() || 'delivered'}`}>
                    {order.status || 'Delivered'}
                  </span>
                  <span className="amount">
                    ${order.totalAmount ? Number(order.totalAmount).toFixed(2) : '0.00'}
                  </span>
                </div>
              </div>

              <div className="items-list">
                {order.items.map((item) => (
                  <div key={item.id} className="product-item">
                    <div className="img-holder">
                      <img src={item.thumbnail || item.images?.[0]} alt={item.title} />
                    </div>
                    <div className="details">
                      <h4>{item.title}</h4>
                      <p className="item-meta">
                        Qty: <span>{item.quantity}</span> • Price: <span>${item.price}</span>
                      </p>
                    </div>
                    <div className="actions">
                      <Link to={`/product/${item.id}`} className="reorder-btn">
                         Buy Again
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrderHistory;