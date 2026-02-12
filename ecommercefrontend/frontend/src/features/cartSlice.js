import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/cart');
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
});

export const addToCart = createAsyncThunk('cart/add', async ({ productId, quantity = 1 }, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/cart', { productId, quantity });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to add to cart');
    }
});

export const updateCartItem = createAsyncThunk('cart/update', async ({ productId, quantity }, { rejectWithValue }) => {
    try {
        const { data } = await api.put(`/cart/${productId}`, { quantity });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to update cart');
    }
});

export const removeFromCart = createAsyncThunk('cart/remove', async (productId, { rejectWithValue }) => {
    try {
        const { data } = await api.delete(`/cart/${productId}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to remove from cart');
    }
});

export const clearCartItems = createAsyncThunk('cart/clear', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.delete('/cart/clear');
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to clear cart');
    }
});

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cart: { items: [], totalPrice: 0, totalItems: 0 },
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.fulfilled, (state, action) => { state.cart = action.payload.cart; })
            .addCase(addToCart.pending, (state) => { state.loading = true; })
            .addCase(addToCart.fulfilled, (state, action) => { state.loading = false; state.cart = action.payload.cart; })
            .addCase(addToCart.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            .addCase(updateCartItem.fulfilled, (state, action) => { state.cart = action.payload.cart; })
            .addCase(removeFromCart.fulfilled, (state, action) => { state.cart = action.payload.cart; })
            .addCase(clearCartItems.fulfilled, (state) => { state.cart = { items: [], totalPrice: 0, totalItems: 0 }; });
    },
});

export default cartSlice.reducer;
