import { configureStore } from "@reduxjs/toolkit";
import favoriteSlice from "./favoriteSlice";
import { useDispatch, useSelector } from "react-redux";
import productsSlice from "./productsSlice";

export const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    favorites: favoriteSlice.reducer,
  },
});

export type AppState = ReturnType<typeof store.getState>;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
