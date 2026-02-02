import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import './Admin.css';

const Dashboard = () => {
  const { userInfo } = useSelector(state => state.auth);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get('/api/admin/dashboard', config);
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [userInfo]);

  if (loading) return <div className="admin-page">Loading...</div>;
  if (!stats) return <div className="admin-page">Failed to load dashboard</div>;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="admin-nav">
        <Link to="/admin/dashboard" className="active">Dashboard</Link>
        <Link to="/admin/products">Products</Link>
        <Link to="/admin/categories">Categories</Link>
        <Link to="/admin/orders">Orders</Link>
        <Link to="/admin/users">Users</Link>
      </div>

      <div className="admin-grid">
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="value">₹{stats.totalRevenue?.toLocaleString() || 0}</p>
        </div>
        <Link to="/admin/orders" className="stat-card clickable">
          <h3>Total Orders</h3>
          <p className="value">{stats.totalOrders || 0}</p>
        </Link>
        <Link to="/admin/users" className="stat-card clickable">
          <h3>Total Users</h3>
          <p className="value">{stats.totalUsers || 0}</p>
        </Link>
        <Link to="/admin/products" className="stat-card clickable">
          <h3>Total Products</h3>
          <p className="value">{stats.totalProducts || 0}</p>
        </Link>
      </div>

      <div className="admin-table">
        <h2 style={{ padding: '1rem', margin: 0 }}>Recent Orders</h2>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders && stats.recentOrders.length > 0 ? (
              stats.recentOrders.map(order => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6)}</td>
                  <td>{order.user?.name || 'Unknown'}</td>
                  <td>₹{order.totalPrice?.toLocaleString()}</td>
                  <td>{order.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>No orders yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
