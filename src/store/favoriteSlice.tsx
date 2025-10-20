import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type ProductId } from "@/types";

interface FavoritesState {
  items: ProductId[];
}

const initialState: FavoritesState = {
  items: JSON.parse(localStorage.getItem("favoriteProducts") || "[]"),
};

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<ProductId>) {
      state.items.push(action.payload);
    },
    removeFavorite(state, action: PayloadAction<ProductId>) {
      state.items = state.items.filter((id) => id !== action.payload);
    },
  },
});

export const { addFavorite, removeFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;
