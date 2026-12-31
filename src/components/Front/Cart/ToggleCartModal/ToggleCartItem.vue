<template>
  <li class="cart-item">
    <button
      type="button"
      class="cart-item__photo"
      :aria-label="'查看 ' + cart_item.product.title"
      @click="$router.push('/detail/' + cart_item.product.id); $emit('close')"
    >
      <img
        :src="cart_item.product.imageUrl || cafeDefaultImg"
        alt=""
        @error="$event.target.src = cafeDefaultImg"
      >
    </button>
    <div class="cart-item__info">
      <div class="cart-item__top">
        <h3>{{ cart_item.product.title }}</h3>
        <button
          type="button"
          class="cart-item__del"
          :aria-label="'移除 ' + cart_item.product.title"
          @click="deleteCurrentCartItem(cart_item.id)"
        >
          <Trash2 :size="15" />
        </button>
      </div>
      <p class="cart-item__meta">
        <template v-if="cart_item.product.area">台灣｜{{ cart_item.product.area }}　・　</template>單價 NT$ {{ cart_item.product.price.toLocaleString() }}
      </p>
      <div class="cart-item__row">
        <span class="cart-item__qty">
          <button type="button" aria-label="減少數量" @click="modifyNum('minus', cart_item.id)"><Minus :size="14" /></button>
          <b aria-live="polite">{{ item_qty }}</b>
          <button type="button" aria-label="增加數量" @click="modifyNum('add', cart_item.id)"><Plus :size="14" /></button>
        </span>
        <span class="cart-item__price"><span>NT$</span> {{ (item_qty * cart_item.product.price).toLocaleString() }}</span>
      </div>
    </div>
  </li>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { Minus, Plus, Trash2 } from 'lucide-vue-next';
import axios from 'axios';
import { toast } from 'vue-sonner';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';

const props = defineProps({
  cart_item: Object,
});

const emit = defineEmits(['getData', 'close']);

const item_qty = ref(0);

function deleteCurrentCartItem(cartItemId) {
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart/${cartItemId}`;
  axios.delete(url)
    .then((response) => {
      if (response.data.success) {
        toast('已從購物車移除');
        emit('getData');
      }
    })
    .catch(() => {
      toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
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
      if (response.data.success) {
        emit('getData');
      } else {
        toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
      }
    })
    .catch(() => {
      toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
    });
}

onMounted(() => {
  item_qty.value = props.cart_item.qty;
});

watch(() => props.cart_item, () => {
  item_qty.value = props.cart_item.qty;
});
</script>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  gap: 1.1rem;
  padding: 1.2rem 0;
  border-top: 1px solid rgba(27, 18, 13, 0.14);
}

.cart-item__photo {
  width: 76px;
  height: 100px;
  overflow: hidden;
  border-radius: 999px 999px 10px 10px;
  cursor: pointer;
}

.cart-item__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item__info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.cart-item__top {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.cart-item h3 {
  flex: 1;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  font: 900 1.15rem/1.35 var(--font-serif);
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-brand-deep);
}

.cart-item__del {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  margin: -2px -6px 0 0;
  border-radius: 50%;
  color: #6f645f;
  cursor: pointer;
  transition: all 0.3s;
}

.cart-item__del:hover {
  background: rgba(114, 70, 50, 0.1);
  color: var(--color-brand-deep);
}

.cart-item__meta {
  margin: 0.15rem 0 0;
  font-size: 12px;
  color: #6f645f;
}

.cart-item__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 0.7rem;
}

.cart-item__qty {
  display: inline-flex;
  align-items: center;
  height: 34px;
  border: 1px solid rgba(27, 18, 13, 0.3);
  border-radius: 999px;
}

.cart-item__qty button {
  display: grid;
  place-items: center;
  width: 34px;
  height: 32px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.3s;
}

.cart-item__qty button:hover {
  background: var(--color-brand-deep);
  color: #fff;
}

.cart-item__qty b {
  min-width: 1.6rem;
  font: 500 15px/1 var(--font-sans);
  text-align: center;
}

.cart-item__price {
  font: 500 16px/1 var(--font-sans);
}

.cart-item__price span {
  font-size: 11px;
  color: #6f645f;
}
</style>
