import { Product } from "@/app/products/columns";
import { create } from "zustand";

interface ProductStore {
  products: Product[];
  isLoaded: boolean;
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  isLoaded: false,
  setProducts: (products) => set({ products, isLoaded: true }),
  addProduct: (product) =>
    set((state) => ({ products: [product, ...state.products] })),
}));
