<template>
  <div class="border rounded-lg mb-3 overflow-hidden">
    <!-- 標題列 -->
    <div class="flex items-center gap-2 px-3 py-2 bg-gray-100 border-b text-sm">
      <span class="font-bold">#{{ order }}</span>
      <span class="border border-black px-1.5 py-0.5 text-xs rounded">{{ cart_item.product.category }}</span>
      {{ cart_item.product.title }} 折價券
    </div>
    <!-- 內容 -->
    <div class="p-3">
      <div class="flex gap-3">
        <div class="w-1/2">
          <img
            :src="cart_item.product.imageUrl"
            alt="購物車單一品項的主圖"
            class="w-full h-auto rounded"
          >
        </div>
        <div class="w-1/2 flex flex-col justify-between">
          <p class="font-bold text-brand mb-2">NT$ {{ (item_qty * cart_item.product.price).toLocaleString() }}</p>
          <!-- 數量控制 -->
          <div class="flex items-center border rounded overflow-hidden mb-2">
            <button
              type="button"
              class="px-2 py-1 hover:bg-gray-100"
              @click="modifyNum('minus', cart_item.id)"
            >
              <Minus :size="14" />
            </button>
            <input
              type="text"
              class="w-10 text-center border-l border-r py-1 text-sm"
              :value="item_qty"
              aria-label="數量"
              readonly
            >
            <button
              class="px-2 py-1 hover:bg-gray-100"
              type="button"
              @click="modifyNum('add', cart_item.id)"
            >
              <Plus :size="14" />
            </button>
          </div>
          <button
            type="button"
            class="px-3 py-1 border border-gray-400 text-gray-600 rounded text-sm hover:bg-gray-100"
            @click="deleteCurrentCartItem(cart_item.id)"
          >
            刪除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { Minus, Plus } from 'lucide-vue-next';
import axios from 'axios';
import Swal from 'sweetalert2';

const props = defineProps({
  cart_item: Object,
  order: Number,
});

const emit = defineEmits(['getData']);

const item_qty = ref(0);

function deleteCurrentCartItem(cartItemId) {
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart/${cartItemId}`;
  axios.delete(url)
    .then((response) => {
      if (response.data.success) {
        Swal.fire('已成功刪除！');
        emit('getData');
      }
    })
    .catch(() => {
      Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
    });
}

function modifyNum(operation, cartItemId) {
  if (operation === 'add') {
    item_qty.value += 1;
  } else {
    item_qty.value -= 1;
    if (item_qty.value === 0) {
      deleteCurrentCartItem(cartItemId);
      return;
    }
  }
  updateCartItemNum(cartItemId);
}

function updateCartItemNum(cartItemId) {
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart/${cartItemId}`;
  axios.put(url, { data: { product_id: cartItemId, qty: item_qty.value } })
    .then((response) => {
      if (!response.data.success) {
        Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      }
    })
    .catch(() => {
      Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
    });
}

onMounted(() => {
  item_qty.value = props.cart_item.qty;
});

watch(() => props.cart_item, () => {
  item_qty.value = props.cart_item.qty;
});
</script>
