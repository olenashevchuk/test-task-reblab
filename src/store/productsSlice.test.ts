import productsSlice, { fetchProducts } from "@/store/productsSlice";
import { type Product } from "@/types";

describe("productsSlice reducer", () => {
  const initialState = {
    items: [],
    loading: true,
    error: null,
    entities: {},
  };

  it("should return the initial state", () => {
    expect(productsSlice.reducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("should handle fetchProducts.pending", () => {
    const action = { type: fetchProducts.pending.type };
    const state = productsSlice.reducer(initialState, action);
    expect(state).toEqual({
      ...initialState,
      loading: true,
      error: null,
    });
  });

  it("should handle fetchProducts.fulfilled", () => {
    const mockProducts: Product[] = [
      {
        id: "1",
        title: "Apple",
        description: "Crisp and juicy green apples.",
        price: 1.5,
        category: "fruits",
        image:
          "https://images.silpo.ua/v2/products/1600x1600/webp/a2415de2-7ff1-4e89-be9b-168ef7819e13.png",
      },
      {
        id: "2",
        title: "Apple Strudel",
        price: 3.5,
        image:
          "https://images.silpo.ua/v2/products/1600x1600/webp/d8673c9b-4c6d-40ad-a082-acf466e9f992.png",
        category: "bakery",
        description: "Delicious pastry filled with apple and cinnamon.",
      },
    ];

    const action = {
      type: fetchProducts.fulfilled.type,
      payload: mockProducts,
    };
    const state = productsSlice.reducer(initialState, action);

    expect(state.items).toEqual(mockProducts);
    expect(state.entities).toEqual({
      "1": mockProducts[0],
      "2": mockProducts[1],
    });
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should handle fetchProducts.rejected", () => {
    const action = { type: fetchProducts.rejected.type };
    const state = productsSlice.reducer(initialState, action);

    expect(state.loading).toBe(false);
    expect(state.error).toBe("Failed to load products");
  });
});
