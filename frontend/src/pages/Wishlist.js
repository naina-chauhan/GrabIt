import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';
import { addToCart } from '../store/slices/cartSlice';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import './Wishlist.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  const handleAddToCart = (product) => {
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

  const handleRemove = (productId) => {
    dispatch(removeFromWishlist(productId));
    toast.success('Removed from wishlist');
  };

  if (loading) return <Loader />;

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1 className="page-title">My Wishlist</h1>

        {items.length === 0 ? (
          <div className="empty-wishlist">
            <p>Your wishlist is empty</p>
            <Link to="/products" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {items.map(product => (
              <div key={product._id} className="wishlist-item">
                <Link to={`/product/${product._id}`}>
                  <img src={product.images[0]} alt={product.name} />
                </Link>
                <div className="wishlist-info">
                  <Link to={`/product/${product._id}`}>
                    <h3>{product.name}</h3>
                  </Link>
                  <p className="price">₹{product.price}</p>
                  <div className="wishlist-actions">
                    <button onClick={() => handleAddToCart(product)} className="btn btn-primary">
                      <FiShoppingCart /> Add to Cart
                    </button>
                    <button onClick={() => handleRemove(product._id)} className="btn-icon">
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
