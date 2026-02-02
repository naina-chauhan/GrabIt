import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, FiLogOut, FiSearch } from 'react-icons/fi';
import { logout } from '../store/slices/authSlice';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { userInfo } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const categories = [
    'Beauty & Personal Care',
    'Fashion & Clothing',
    'Sports & Fitness',
    'Electronics & Gadgets',
    'Home Decoration',
    'Kitchen & Dining',
    'Food & Cheating Diet'
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">grabit</Link>
          
          <form className="search-bar" onSubmit={handleSearch}>
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Try Saree, Kurti or Search by Product Code"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <nav className={`nav ${menuOpen ? 'active' : ''}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
            {userInfo?.role === 'admin' && (
              <Link to="/admin/dashboard" onClick={() => setMenuOpen(false)}>Admin</Link>
            )}
          </nav>

          <div className="header-actions">
            <Link to="/wishlist" className="icon-btn-with-label">
              <FiHeart className="action-icon" />
              <span className="action-label">Wishlist</span>
            </Link>
            <Link to="/cart" className="icon-btn-with-label cart-btn">
              <FiShoppingCart className="action-icon" />
              {items.length > 0 && <span className="badge">{items.length}</span>}
              <span className="action-label">Cart</span>
            </Link>
            {userInfo ? (
              <div className="user-menu">
                <button className="icon-btn-with-label">
                  <FiUser className="action-icon" />
                  <span className="action-label">Profile</span>
                </button>
                <div className="dropdown">
                  <Link to="/profile">Profile</Link>
                  <Link to="/orders">Orders</Link>
                  <button onClick={handleLogout}><FiLogOut /> Logout</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="icon-btn-with-label">
                <FiUser className="action-icon" />
                <span className="action-label">Login</span>
              </Link>
            )}
          </div>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Categories Navigation Bar */}
      <div className="categories-bar">
        <div className="container">
          <div className="categories-nav">
            {categories.map((category, index) => (
              <button 
                key={index} 
                onClick={() => handleCategoryClick(category)}
                className="category-link"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
