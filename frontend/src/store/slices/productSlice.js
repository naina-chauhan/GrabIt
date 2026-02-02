import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async (params = {}) => {
  // Filter out empty values
  const cleanParams = Object.entries(params).reduce((acc, [key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      acc[key] = value;
    }
    return acc;
  }, {});
  
  const queryString = new URLSearchParams(cleanParams).toString();
  const { data } = await axios.get(`/api/products${queryString ? `?${queryString}` : ''}`);
  return data;
});

export const fetchProductById = createAsyncThunk('products/fetchProductById', async (id) => {
  const { data } = await axios.get(`/api/products/${id}`);
  return data;
});

export const fetchFeaturedProducts = createAsyncThunk('products/fetchFeatured', async () => {
  const { data } = await axios.get('/api/products/featured');
  return data;
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    featured: [],
    currentProduct: null,
    loading: false,
    error: null,
    page: 1,
    pages: 1,
    total: 0
  },
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.featured = action.payload;
      });
  }
});

export const { clearCurrentProduct } = productSlice.actions;
export default productSlice.reducer;
