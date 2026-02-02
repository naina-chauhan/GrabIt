import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { FiSearch } from 'react-icons/fi';
import './Products.css';

const Products = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { items, loading, page, pages } = useSelector(state => state.products);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
    sort: 'newest'
  });

  useEffect(() => {
    // Update filters when URL params change
    const urlCategory = searchParams.get('category');
    const urlSearch = searchParams.get('search');
    
    setFilters(prev => ({
      ...prev,
      category: urlCategory || '',
      search: urlSearch || ''
    }));
  }, [searchParams]);

  useEffect(() => {
    dispatch(fetchProducts(filters));
  }, [dispatch, filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchProducts(filters));
  };

  const clearCategoryFilter = () => {
    setFilters({ ...filters, category: '' });
  };

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="page-title">
          {filters.category ? `${filters.category}` : 'All Products'}
        </h1>

        {filters.category && (
          <div className="active-filter">
            <span>Category: {filters.category}</span>
            <button onClick={clearCategoryFilter} className="clear-filter-btn">✕</button>
          </div>
        )}

        <div className="filters-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              name="search"
              placeholder="Search products..."
              value={filters.search}
              onChange={handleFilterChange}
              className="search-input"
            />
            <button type="submit" className="btn btn-primary">
              <FiSearch />
            </button>
          </form>

          <div className="filters">
            <select name="sort" value={filters.sort} onChange={handleFilterChange} className="filter-select">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            <input
              type="number"
              name="minPrice"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={handleFilterChange}
              className="filter-input"
            />

            <input
              type="number"
              name="maxPrice"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              className="filter-input"
            />

            <select name="minRating" value={filters.minRating} onChange={handleFilterChange} className="filter-select">
              <option value="">All Ratings</option>
              <option value="4">4★ & above</option>
              <option value="3">3★ & above</option>
              <option value="2">2★ & above</option>
            </select>
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : items.length === 0 ? (
          <div className="no-products">
            <p>No products found {filters.category && `in ${filters.category}`}</p>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {items.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {pages > 1 && (
              <div className="pagination">
                {[...Array(pages).keys()].map(x => (
                  <button
                    key={x + 1}
                    onClick={() => setFilters({ ...filters, page: x + 1 })}
                    className={`page-btn ${page === x + 1 ? 'active' : ''}`}
                  >
                    {x + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Products;
