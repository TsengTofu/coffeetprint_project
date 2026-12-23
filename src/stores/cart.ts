import { defineStore } from 'pinia';
import { getCart, clearCart as clearCartApi } from '@/services/api';

interface CartProduct {
  id: string;
  title: string;
  imageUrl?: string;
  price: number;
  origin_price: number;
  [key: string]: unknown;
}

export interface CartItem {
  id: string;
  product_id: string;
  qty: number;
  total: number;
  final_total: number;
  product: CartProduct;
  coupon?: unknown;
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    carts: [] as CartItem[],
    total: 0,
    finalTotal: 0,
    loading: false,
  }),
  actions: {
    async fetchCart(): Promise<void> {
      this.loading = true;
      try {
        const { data } = await getCart();
        if (data.success) {
          this.carts = data.data.carts;
          this.total = data.data.total;
          this.finalTotal = data.data.final_total;
        }
      } finally {
        this.loading = false;
      }
    },
    async clearAll(): Promise<void> {
      await clearCartApi();
      this.carts = [];
      this.total = 0;
      this.finalTotal = 0;
    },
    reset(): void {
      this.carts = [];
      this.total = 0;
      this.finalTotal = 0;
    },
  },
  getters: {
    count: (state) => state.carts.length,
  },
});
