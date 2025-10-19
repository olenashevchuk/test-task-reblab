export type ProductCategory = "drinks" | "bakery" | "fruits";

export type ProductId = string;

export interface Product {
  id: ProductId;
  title: string;
  price: number;
  category: ProductCategory;
  image: string;
  description?: string;
}
