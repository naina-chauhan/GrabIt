import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderById } from '../store/slices/orderSlice';
import Loader from '../components/Loader';
import './Orders.css';

const OrderDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentOrder: order, loading } = useSelector(state => state.orders);

  useEffect(() => {
    dispatch(fetchOrderById(id));
  }, [dispatch, id]);

  if (loading || !order) return <Loader />;

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">Order Details</h1>
        <div className="order-card">
          <div className="order-header">
            <div>
              <p className="order-id">Order #{order._id}</p>
              <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <span className={`order-status ${order.status}`}>{order.status}</span>
          </div>
          <div className="order-items">
            {order.orderItems.map(item => (
              <div key={item._id}>
                <img src={item.image} alt={item.name} />
                <p>{item.name} x {item.quantity}</p>
              </div>
            ))}
          </div>
          <div className="order-footer">
            <p className="order-total">₹{order.totalPrice.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
