import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../store/slices/orderSlice';
import Loader from '../components/Loader';
import './Orders.css';

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector(state => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders yet</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <Link key={order._id} to={`/order/${order._id}`} className="order-card">
                <div className="order-header">
                  <div>
                    <p className="order-id">Order #{order._id.slice(-8)}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`order-status ${order.status}`}>{order.status}</span>
                </div>
                <div className="order-items">
                  {order.orderItems.slice(0, 3).map(item => (
                    <img key={item._id} src={item.image} alt={item.name} />
                  ))}
                  {order.orderItems.length > 3 && (
                    <span className="more-items">+{order.orderItems.length - 3}</span>
                  )}
                </div>
                <div className="order-footer">
                  <p className="order-total">₹{order.totalPrice.toFixed(2)}</p>
                  <p className="order-items-count">{order.orderItems.length} items</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
