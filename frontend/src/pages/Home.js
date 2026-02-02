import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { FiTag, FiTrendingUp, FiZap } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.products);

  useEffect(() => {
    // Fetch first 9 products
    dispatch(fetchProducts({ limit: 9 }));
  }, [dispatch]);

  return (
    <div className="home">
      {/* Current Sale Banner */}
      <section className="sale-banner">
        <div className="container">
          <div className="sale-banner-wrapper">
            <div className="sale-image-left">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop" 
                alt="Shopping Girl with Bags" 
              />
            </div>
            <div className="sale-content">
              <div className="sale-badge-wrapper">
                <div className="sale-badge pulse">
                  <FiZap className="zap-icon" />
                  <span>LIVE NOW</span>
                </div>
              </div>
              <h2 className="sale-title">
                <span className="sale-text-line">Current</span>
                <span className="sale-text-highlight">MEGA SALE</span>
                <span className="sale-text-line">Up to 70% OFF</span>
              </h2>
              <div className="sale-features">
                <div className="sale-feature">
                  <FiTag className="feature-icon" />
                  <span>Extra 10% on First Order</span>
                </div>
                <div className="sale-feature">
                  <FiTrendingUp className="feature-icon" />
                  <span>Trending Deals</span>
                </div>
              </div>
              <Link to="/products" className="btn-sale">
                SHOP NOW
                <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hero">
        <div className="container">
          <div className="hero-wrapper">
            <div className="hero-content">
              <div className="hero-text-animated">
                <h1 className="hero-title-main">
                  <span className="title-line">Mega</span>
                  <span className="title-line title-highlight">Sales</span>
                  <span className="title-line">Festival</span>
                </h1>
              </div>
              <p className="hero-subtitle">Shop the latest trends with exclusive deals</p>
              <Link to="/products" className="btn btn-primary">Shop Now</Link>
            </div>
            <div className="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop&crop=faces" 
                alt="Shopping Girl" 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          {loading ? (
            <Loader />
          ) : (
            <div className="products-grid">
              {items.slice(0, 9).map((product, index) => (
                <div 
                  key={product._id} 
                  className="product-card-wrapper"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>On orders over ₹100</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Dedicated customer service</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
