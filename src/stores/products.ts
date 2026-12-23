import { defineStore } from 'pinia';
import { getAllProducts } from '@/services/api';
import type { Product } from '@/services/schemas';

export const useProductsStore = defineStore('products', {
  state: () => ({
    allProducts: [] as Product[],
    loaded: false,
    loading: false,
  }),
  actions: {
    async fetchAllProducts(force = false): Promise<void> {
      if (this.loaded && !force) return;
      this.loading = true;
      try {
        const { data } = await getAllProducts();
        if (data.success) {
          this.allProducts = data.products;
          this.loaded = true;
        }
      } finally {
        this.loading = false;
      }
    },
  },
  getters: {
    productsByCategory: (state) => (category: string) =>
      state.allProducts.filter((p) => p.category === category),
    productsByIds: (state) => (ids: string[]) =>
      state.allProducts.filter((p) => ids.includes(p.id)),
  },
});
