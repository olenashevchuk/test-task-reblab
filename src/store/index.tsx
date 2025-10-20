import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import favoriteReducer from "./favoriteSlice";
import { useDispatch, useSelector } from "react-redux";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    favorites: favoriteReducer,
  },
});

export type AppState = ReturnType<typeof store.getState>;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
