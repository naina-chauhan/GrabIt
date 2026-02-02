import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { getState }) => {
  const { auth } = getState();
  const config = { headers: { Authorization: `Bearer ${auth.userInfo.token}` } };
  const { data } = await axios.get('/api/users/wishlist', config);
  return data;
});

export const addToWishlist = createAsyncThunk('wishlist/add', async (productId, { getState }) => {
  const { auth } = getState();
  const config = { headers: { Authorization: `Bearer ${auth.userInfo.token}` } };
  await axios.post(`/api/users/wishlist/${productId}`, {}, config);
  return productId;
});

export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (productId, { getState }) => {
  const { auth } = getState();
  const config = { headers: { Authorization: `Bearer ${auth.userInfo.token}` } };
  await axios.delete(`/api/users/wishlist/${productId}`, config);
  return productId;
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload);
      });
  }
});

export default wishlistSlice.reducer;
