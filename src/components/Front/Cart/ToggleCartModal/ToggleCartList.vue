<template>
  <ul v-if="cart_list.length > 0" class="cart-list">
    <ToggleCartItem
      v-for="(item, key) in cart_list"
      :key="'cart_' + key"
      :cart_item="item"
      @get-data="getCartList"
      @close="$emit('close')"
    />
  </ul>
  <div v-else class="cart-empty">
    <div class="cart-empty__arch">
      <img src="@/assets/images/cafe_default/cafe_default.jpg" alt="" />
    </div>
    <h3>還沒有想去的角落</h3>
    <p>逛逛寶藏餐廳，把喜歡的先放進來。</p>
    <button type="button" @click="$router.push('/products'); $emit('close')">
      去逛逛 <i aria-hidden="true"><ArrowRight :size="18" /></i>
    </button>
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next';
import ToggleCartItem from './ToggleCartItem.vue';

defineProps({
  cart_list: Array,
  getCartList: Function,
});

defineEmits(['close']);
</script>

<style scoped>
.cart-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.cart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 100%;
  padding: 2rem 0;
  text-align: center;
}

.cart-empty__arch {
  width: 150px;
  aspect-ratio: 3 / 4;
  margin-bottom: 1rem;
  overflow: hidden;
  border-radius: 999px 999px 14px 14px;
}

.cart-empty__arch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.75);
}

.cart-empty h3 {
  margin: 0;
  font: 900 1.5rem/1.3 var(--font-serif);
  color: var(--color-brand-deep);
}

.cart-empty p {
  margin: 0;
  font-size: 13px;
  color: #6f645f;
}

.cart-empty button {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  height: 52px;
  margin-top: 1.2rem;
  padding: 0 6px 0 1.5rem;
  border-radius: 999px;
  background: var(--color-brand-deep);
  color: var(--color-paper);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.3s;
}

.cart-empty button:hover {
  background: var(--color-explore);
}

.cart-empty button i {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-paper);
  color: var(--color-brand-deep);
}
</style>
