import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist } from '../store/slices/wishlistSlice';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct: product, loading } = useSelector(state => state.products);
  const { userInfo } = useSelector(state => state.auth);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Product out of stock');
      return;
    }
    dispatch(addToCart({
      product: product._id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity,
      stock: product.stock
    }));
    toast.success('Added to cart');
  };

  const handleAddToWishlist = () => {
    if (!userInfo) {
      toast.error('Please login to add to wishlist');
      return;
    }
    dispatch(addToWishlist(product._id));
    toast.success('Added to wishlist');
  };

  if (loading || !product) return <Loader />;

  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-layout">
          <div className="product-images">
            <div className="main-image">
              <img src={product.images[selectedImage]} alt={product.name} />
            </div>
            <div className="image-thumbnails">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className={selectedImage === idx ? 'active' : ''}
                  onClick={() => setSelectedImage(idx)}
                />
              ))}
            </div>
          </div>

          <div className="product-details">
            <h1>{product.name}</h1>
            
            <div className="rating-section">
              <div className="rating">
                <FiStar fill="var(--secondary-cta)" color="var(--secondary-cta)" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="reviews">({product.numReviews} reviews)</span>
              </div>
            </div>

            <div className="price-section">
              <span className="price">₹{product.price}</span>
              {product.comparePrice && (
                <>
                  <span className="compare-price">₹{product.comparePrice}</span>
                  <span className="discount">
                    {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="description">{product.description}</p>

            <div className="stock-info">
              {product.stock > 0 ? (
                <span className="in-stock">In Stock ({product.stock} available)</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            <div className="quantity-section">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
              </div>
            </div>

            <div className="action-buttons">
              <button onClick={handleAddToCart} className="btn btn-primary" disabled={product.stock === 0}>
                <FiShoppingCart /> Add to Cart
              </button>
              <button onClick={handleAddToWishlist} className="btn btn-secondary">
                <FiHeart /> Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
