import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist } from '../store/slices/wishlistSlice';
import { toast } from 'react-toastify';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector(state => state.auth);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity: 1,
      stock: product.stock
    }));
    toast.success('Added to cart');
  };

  const handleAddToWishlist = (e) => {
    e.preventDefault();
    if (!userInfo) {
      toast.error('Please login to add to wishlist');
      return;
    }
    dispatch(addToWishlist(product._id));
    toast.success('Added to wishlist');
  };

  return (
    <div className="product-card fade-in">
      <Link to={`/product/${product._id}`} className="product-image-link">
        <div className="product-image">
          <img src={product.images[0]} alt={product.name} loading="lazy" />
          {product.comparePrice && (
            <span className="discount-badge">
              {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF
            </span>
          )}
          <div className="product-actions">
            <button onClick={handleAddToWishlist} className="action-btn" title="Add to Wishlist">
              <FiHeart />
            </button>
            <button onClick={handleAddToCart} className="action-btn" disabled={product.stock === 0} title="Add to Cart">
              <FiShoppingCart />
            </button>
          </div>
        </div>
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="rating">
          <FiStar fill="var(--secondary-cta)" color="var(--secondary-cta)" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="reviews">({product.numReviews})</span>
        </div>
        <div className="price-section">
          <span className="price">₹{product.price}</span>
          {product.comparePrice && (
            <span className="compare-price">₹{product.comparePrice}</span>
          )}
        </div>
        {product.stock === 0 && <span className="out-of-stock">Out of Stock</span>}
        
        <div className="product-bottom-actions">
          <button onClick={handleAddToWishlist} className="action-btn-horizontal wishlist-btn" title="Add to Wishlist">
            <FiHeart /> Wishlist
          </button>
          <button onClick={handleAddToCart} className="action-btn-horizontal cart-btn" disabled={product.stock === 0} title="Add to Cart">
            <FiShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
