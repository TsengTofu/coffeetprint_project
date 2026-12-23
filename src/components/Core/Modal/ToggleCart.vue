<template>
  <!-- Overlay -->
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-[200]"
      @click="isOpen = false"
    ></div>
  </Transition>

  <!-- Side drawer -->
  <Transition name="slide">
    <div
      v-if="isOpen"
      class="fixed top-0 right-0 h-full w-full sm:w-[360px] bg-white z-[300] flex flex-col shadow-xl"
    >
      <div class="flex items-center justify-between px-4 py-3 border-b">
        <h5 class="flex items-center gap-2 m-0 font-bold text-base">
          <ShoppingCart :size="18" />我的購物車
        </h5>
        <button type="button" class="p-1 hover:opacity-70" @click="isOpen = false" aria-label="Close">
          <X :size="18" />
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-4">
        <div class="flex items-center justify-between mb-4">
          <p class="m-0 text-sm">購物車目前有 <span class="font-bold">{{ cartStore.count }}</span> 個產品</p>
          <button
            v-if="cartStore.count > 0"
            type="button"
            class="px-3 py-1.5 bg-brand text-white rounded text-sm"
            @click="directToPage('cart')"
          >
            查看購物車
          </button>
        </div>

        <ToggleCartList
          :cart_list="cartStore.carts"
          :getCartList="cartStore.fetchCart"
        />

        <button
          v-if="cartStore.count > 0"
          type="button"
          class="mt-4 w-full px-4 py-2 border border-gray-400 text-gray-600 rounded hover:bg-gray-100 text-sm"
          @click="clearAllCartList"
        >
          清空購物車
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { ShoppingCart, X } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2';
import { emitter } from '@/emitter';
import { useCartStore } from '@/stores/cart';
import ToggleCartList from '../../Front/Cart/ToggleCartModal/ToggleCartList.vue';

const router = useRouter();
const cartStore = useCartStore();
const isOpen = ref(false);

function directToPage(pageName) {
  router.push(`/${pageName}`);
  isOpen.value = false;
}

async function clearAllCartList() {
  try {
    await cartStore.clearAll();
    Swal.fire('已清空購物車');
  } catch {
    Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
  }
}

onMounted(() => {
  cartStore.fetchCart();
  emitter.on('openCart', () => { isOpen.value = true; });
  emitter.on('updateCartList', () => cartStore.fetchCart());
  emitter.on('clearCartList', () => cartStore.reset());
});

onUnmounted(() => {
  emitter.off('openCart');
  emitter.off('updateCartList');
  emitter.off('clearCartList');
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-enter-active, .slide-leave-active { transition: transform 0.3s ease; }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
</style>
