import { createSlice } from '@reduxjs/toolkit';

const cartItemsFromStorage = localStorage.getItem('cartItems')
  ? JSON.parse(localStorage.getItem('cartItems'))
  : [];

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: cartItemsFromStorage,
    shippingAddress: {}
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.items.find(x => x.product === item.product);
      
      if (existItem) {
        state.items = state.items.map(x => x.product === existItem.product ? item : x);
      } else {
        state.items.push(item);
      }
      
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(x => x.product !== action.payload);
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    updateCartQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(x => x.product === productId);
      if (item) {
        item.quantity = quantity;
        localStorage.setItem('cartItems', JSON.stringify(state.items));
      }
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('cartItems');
    }
  }
});

export const { addToCart, removeFromCart, updateCartQuantity, saveShippingAddress, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
