import { defineStore } from 'pinia';
import LocalStorageSupport from '@/Support/LocalStorageSupport';
import { getAllProducts } from '@/services/api';
import type { Product } from '@/services/schemas';

const storage = LocalStorageSupport<string[]>('CoffeetPrintFavorite');

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    ids: (storage.getItem() ?? []) as string[],
    products: [] as Product[],
    loading: false,
  }),
  actions: {
    async fetchProducts(): Promise<void> {
      if (this.ids.length === 0) {
        this.products = [];
        return;
      }
      this.loading = true;
      try {
        const { data } = await getAllProducts();
        if (data.success) {
          this.products = (data.products as Product[]).filter((p) => this.ids.includes(p.id));
        }
      } finally {
        this.loading = false;
      }
    },
    toggle(id: string): void {
      const idx = this.ids.indexOf(id);
      if (idx === -1) {
        this.ids.push(id);
      } else {
        this.ids.splice(idx, 1);
      }
      storage.saveItem(this.ids);
    },
    remove(id: string): void {
      const idx = this.ids.indexOf(id);
      if (idx !== -1) {
        this.ids.splice(idx, 1);
        storage.saveItem(this.ids);
        this.products = this.products.filter((p) => p.id !== id);
      }
    },
    clearAll(): void {
      this.ids = [];
      this.products = [];
      storage.removeItem();
    },
  },
  getters: {
    isFavorite: (state) => (id: string) => state.ids.includes(id),
    count: (state) => state.ids.length,
  },
});
