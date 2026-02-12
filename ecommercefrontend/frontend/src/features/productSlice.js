import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchProducts = createAsyncThunk('products/fetchAll', async (params = {}, { rejectWithValue }) => {
    try {
        const queryStr = new URLSearchParams(params).toString();
        const { data } = await api.get(`/products?${queryStr}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch products');
    }
});

export const fetchProductById = createAsyncThunk('products/fetchById', async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.get(`/products/${id}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch product');
    }
});

export const fetchFeaturedProducts = createAsyncThunk('products/fetchFeatured', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products/featured');
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch featured products');
    }
});

export const fetchDealProducts = createAsyncThunk('products/fetchDeals', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products/deals');
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch deals');
    }
});

export const fetchTopRated = createAsyncThunk('products/fetchTopRated', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products/top-rated');
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch top rated');
    }
});

export const searchAutocomplete = createAsyncThunk('products/autocomplete', async (query, { rejectWithValue }) => {
    try {
        const { data } = await api.get(`/products/search/autocomplete?q=${query}`);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Search failed');
    }
});

const productSlice = createSlice({
    name: 'products',
    initialState: {
        products: [],
        featuredProducts: [],
        dealProducts: [],
        topRatedProducts: [],
        currentProduct: null,
        suggestions: [],
        loading: false,
        error: null,
        filteredCount: 0,
        totalPages: 1,
        page: 1,
    },
    reducers: {
        clearProductError: (state) => { state.error = null; },
        clearCurrentProduct: (state) => { state.currentProduct = null; },
        clearSuggestions: (state) => { state.suggestions = []; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => { state.loading = true; })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload.products;
                state.filteredCount = action.payload.filteredCount;
                state.totalPages = action.payload.totalPages;
                state.page = action.payload.page;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(fetchProductById.pending, (state) => { state.loading = true; })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentProduct = action.payload.product;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
                state.featuredProducts = action.payload.products;
            })
            .addCase(fetchDealProducts.fulfilled, (state, action) => {
                state.dealProducts = action.payload.products;
            })
            .addCase(fetchTopRated.fulfilled, (state, action) => {
                state.topRatedProducts = action.payload.products;
            })
            .addCase(searchAutocomplete.fulfilled, (state, action) => {
                state.suggestions = action.payload.suggestions;
            });
    },
});

export const { clearProductError, clearCurrentProduct, clearSuggestions } = productSlice.actions;
export default productSlice.reducer;
