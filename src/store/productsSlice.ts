import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { type Product, type ProductCategory, type ProductId } from "@/types";

interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  entities: { [id: string]: Product };
}

const initialState: ProductsState = {
  items: [],
  loading: true,
  error: null,
  entities: {},
};

export const fetchProducts = createAsyncThunk<Product[]>(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      await new Promise((r) => setTimeout(r, 300));
      const module = await import("@/data/products.json");

      const products: Product[] = module.default.map((p) => ({
        ...p,
        category: p.category as ProductCategory,
      }));

      return products;
    } catch (error) {
      return rejectWithValue("Failed to load products");
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.items = action.payload;
          state.entities = action.payload.reduce((acc, p) => {
            acc[p.id] = p;
            return acc;
          }, {} as { [id: string]: Product });
          state.loading = false;
        }
      )
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load products";
      });
  },
  selectors: {
    selectProductById: (state: ProductsState, id: ProductId) =>
      state.entities[id],
  },
});

export default productsSlice;
