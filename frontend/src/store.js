import { configureStore, combineReducers } from "@reduxjs/toolkit";
import productsReducer from './slices/productsSlice';

const reducer = combineReducers({
    productsState: productsReducer,
});

const store = configureStore({
    reducer,
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware(), // thunk included
});

export default store;
