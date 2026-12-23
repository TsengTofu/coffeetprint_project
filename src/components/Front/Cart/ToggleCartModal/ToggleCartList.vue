<template>
  <div>
    <template v-if="cart_list.length > 0">
      <div
        v-for="(item, key) in cart_list"
        :key="'cart_' + key"
      >
        <ToggleCartItem
          :cart_item="item"
          :order="parseInt(key) + 1"
          @get-data="getCartList"
        />
      </div>
    </template>
    <template v-else>
      <div class="flex flex-col items-center py-6">
        <p class="text-gray-500 mb-4">現在購物車沒有任何東西喔！</p>
        <div class="w-1/2 mb-4">
          <img
            src="../../../../assets/images/empty_cart.svg"
            alt="空的購物車圖案"
            class="w-full h-auto"
          >
        </div>
        <button
          type="button"
          class="px-4 py-2 bg-brand text-white rounded"
          @click="$router.push('/products')"
        >
          繼續購物
        </button>
      </div>
    </template>
  </div>
</template>

<script setup>
import ToggleCartItem from './ToggleCartItem.vue';

defineProps({
  cart_list: Array,
  getCartList: Function,
});
</script>
