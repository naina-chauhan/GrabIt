import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const { id } = useParams();

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-card">
          <FiCheckCircle className="success-icon" />
          <h1>Order Placed Successfully!</h1>
          <p>Your order has been confirmed</p>
          <p className="order-id">Order ID: {id}</p>
          <div className="success-actions">
            <Link to={`/order/${id}`} className="btn btn-primary">View Order</Link>
            <Link to="/products" className="btn btn-secondary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
