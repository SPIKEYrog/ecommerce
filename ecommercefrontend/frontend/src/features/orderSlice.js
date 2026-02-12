import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

export const createOrder = createAsyncThunk('orders/create', async (orderData, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/orders', orderData);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to create order');
    }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMine', async (params = {}, { rejectWithValue }) => {
    try {
        const queryStr = new URLSearchParams(params).toString();
        const { data } = await api.get(`/orders/me?${queryStr}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch orders');
    }
});

export const fetchOrderById = createAsyncThunk('orders/fetchById', async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.get(`/orders/${id}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch order');
    }
});

const orderSlice = createSlice({
    name: 'orders',
    initialState: {
        orders: [],
        currentOrder: null,
        loading: false,
        error: null,
        total: 0,
        totalPages: 1,
    },
    reducers: {
        clearOrderError: (state) => { state.error = null; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => { state.loading = true; })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.currentOrder = action.payload.order;
            })
            .addCase(createOrder.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            .addCase(fetchMyOrders.pending, (state) => { state.loading = true; })
            .addCase(fetchMyOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload.orders;
                state.total = action.payload.total;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(fetchMyOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
            .addCase(fetchOrderById.fulfilled, (state, action) => { state.currentOrder = action.payload.order; });
    },
});

export const { clearOrderError } = orderSlice.actions;
export default orderSlice.reducer;
