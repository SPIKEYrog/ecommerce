import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/authSlice';
import productReducer from '../features/productSlice';
import cartReducer from '../features/cartSlice';
import wishlistReducer from '../features/wishlistSlice';
import orderReducer from '../features/orderSlice';
import categoryReducer from '../features/categorySlice';
import uiReducer from '../features/uiSlice';

const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer,
        cart: cartReducer,
        wishlist: wishlistReducer,
        orders: orderReducer,
        categories: categoryReducer,
        ui: uiReducer,
    },
    devTools: import.meta.env.DEV,
});

export default store;
