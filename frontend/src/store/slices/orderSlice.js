import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const createOrder = createAsyncThunk('orders/create', async (orderData, { getState, rejectWithValue }) => {
  try {
    const { auth } = getState();
    const config = { headers: { Authorization: `Bearer ${auth.userInfo.token}` } };
    const { data } = await axios.post('/api/orders', orderData, config);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Order creation failed');
  }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMy', async (_, { getState }) => {
  const { auth } = getState();
  const config = { headers: { Authorization: `Bearer ${auth.userInfo.token}` } };
  const { data } = await axios.get('/api/orders/myorders', config);
  return data;
});

export const fetchOrderById = createAsyncThunk('orders/fetchById', async (id, { getState }) => {
  const { auth } = getState();
  const config = { headers: { Authorization: `Bearer ${auth.userInfo.token}` } };
  const { data } = await axios.get(`/api/orders/${id}`, config);
  return data;
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
    success: false
  },
  reducers: {
    clearOrderState: (state) => {
      state.success = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.currentOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      });
  }
});

export const { clearOrderState } = orderSlice.actions;
export default orderSlice.reducer;
