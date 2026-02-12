import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/wishlist');
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch wishlist');
    }
});

export const toggleWishlistItem = createAsyncThunk('wishlist/toggle', async (productId, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/wishlist', { productId });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to update wishlist');
    }
});

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        wishlist: { products: [] },
        loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWishlist.fulfilled, (state, action) => { state.wishlist = action.payload.wishlist; })
            .addCase(toggleWishlistItem.fulfilled, (state, action) => { state.wishlist = action.payload.wishlist; });
    },
});

export default wishlistSlice.reducer;
