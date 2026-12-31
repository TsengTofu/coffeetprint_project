<template>
  <!-- 側邊購物車：骨架用 shadcn 的 Sheet（reka-ui Dialog），焦點鎖定、Esc、捲動鎖定都由元件處理 -->
  <Sheet v-model:open="isOpen">
    <DialogPortal>
      <DialogOverlay class="cart-veil" />
      <DialogContent
        class="cart-drawer"
        :aria-describedby="undefined"
        @interact-outside="keepOpenForToast"
      >
        <header class="cart-drawer__head">
          <div class="cart-drawer__label">
            <span>Cart</span>
            <DialogClose class="cart-drawer__close" aria-label="關閉購物車">
              <X :size="18" />
            </DialogClose>
          </div>
          <SheetTitle class="cart-drawer__title">帶走的<em>角落</em></SheetTitle>
        </header>

        <div class="cart-drawer__body">
          <ToggleCartList
            :cart_list="cartStore.carts"
            :getCartList="cartStore.fetchCart"
            @close="isOpen = false"
          />
        </div>

        <footer v-if="cartStore.count > 0" class="cart-drawer__foot">
          <div class="cart-drawer__total">
            <p>TOTAL　總計金額<span>共 {{ cartStore.count }} 個產品</span></p>
            <b><i>NT$</i>{{ cartStore.finalTotal.toLocaleString() }}</b>
          </div>
          <div class="cart-drawer__acts">
            <button type="button" class="cart-drawer__clear" @click="confirmOpen = true">
              <Trash2 :size="17" />清空
            </button>
            <button type="button" class="cart-drawer__pay" @click="directToPage('cart')">
              確認結帳 <i aria-hidden="true"><ArrowRight :size="18" /></i>
            </button>
          </div>
        </footer>
      </DialogContent>
    </DialogPortal>
  </Sheet>

  <!-- 清空前的確認（reka-ui AlertDialog，shadcn AlertDialog 的底層） -->
  <AlertDialogRoot v-model:open="confirmOpen">
    <AlertDialogPortal>
      <AlertDialogOverlay class="cart-confirm__veil" />
      <AlertDialogContent class="cart-confirm" :aria-describedby="undefined">
        <AlertDialogTitle class="cart-confirm__title">確定要清空購物車嗎？</AlertDialogTitle>
        <div class="cart-confirm__acts">
          <AlertDialogCancel class="cart-confirm__btn">取消</AlertDialogCancel>
          <button type="button" class="cart-confirm__btn cart-confirm__btn--main" @click="clearAllCartList">清空</button>
        </div>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { X, Trash2, ArrowRight } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import {
  DialogPortal, DialogOverlay, DialogContent, DialogClose,
  AlertDialogRoot, AlertDialogPortal, AlertDialogOverlay, AlertDialogContent, AlertDialogTitle, AlertDialogCancel,
} from 'reka-ui';
import { toast } from 'vue-sonner';
import { Sheet, SheetTitle } from '@/components/ui/Sheet';
import { emitter } from '@/emitter';
import { useCartStore } from '@/stores/cart';
import ToggleCartList from '../../Front/Cart/ToggleCartModal/ToggleCartList.vue';

const router = useRouter();
const cartStore = useCartStore();
const isOpen = ref(false);

// 點到上方的提示訊息時不要把購物車關掉
function keepOpenForToast(e) {
  if (e.target instanceof Element && e.target.closest('[data-sonner-toaster]')) e.preventDefault();
}

function directToPage(pageName) {
  router.push(`/${pageName}`);
  isOpen.value = false;
}

const confirmOpen = ref(false);

async function clearAllCartList() {
  confirmOpen.value = false;
  try {
    await cartStore.clearAll();
    toast('已清空購物車');
  } catch {
    toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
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

<!-- 內容被傳送到 body，樣式不能用 scoped -->
<style>
.cart-veil {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(42, 22, 12, 0.42);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.cart-veil[data-state='open'] {
  animation: cart-fade 0.4s ease both;
}

.cart-veil[data-state='closed'] {
  animation: cart-fade 0.3s ease both reverse;
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 300;
  display: flex;
  flex-direction: column;
  width: min(100%, 440px);
  height: 100dvh;
  background: var(--color-paper);
  color: var(--color-ink);
  outline: none;
}

.cart-drawer[data-state='open'] {
  animation: cart-slide 0.6s cubic-bezier(0.65, 0, 0.25, 1) both;
}

.cart-drawer[data-state='closed'] {
  animation: cart-slide 0.4s cubic-bezier(0.65, 0, 0.25, 1) both reverse;
}

@keyframes cart-fade {
  from {
    opacity: 0;
  }
}

@keyframes cart-slide {
  from {
    transform: translateX(100%);
  }
}

.cart-confirm__veil {
  position: fixed;
  inset: 0;
  z-index: 400;
  background: rgba(42, 22, 12, 0.42);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.cart-confirm {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 410;
  width: min(92vw, 24rem);
  padding: 2rem 1.6rem 1.6rem;
  border-radius: 18px;
  background: var(--color-paper);
  text-align: center;
  transform: translate(-50%, -50%);
}

.cart-confirm__title {
  margin: 0;
  font: 900 1.4rem/1.4 var(--font-serif);
  color: var(--color-brand-deep);
}

.cart-confirm__acts {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 1.4rem;
}

.cart-confirm__btn {
  min-width: 6.5rem;
  height: 46px;
  padding: 0 1.4rem;
  border: 1px solid rgba(27, 18, 13, 0.3);
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  color: #6f645f;
  cursor: pointer;
  transition: all 0.3s;
}

.cart-confirm__btn--main {
  border-color: var(--color-brand-deep);
  background: var(--color-brand-deep);
  color: var(--color-paper);
}

.cart-confirm__btn--main:hover {
  border-color: var(--color-explore);
  background: var(--color-explore);
}

.cart-confirm__btn:focus-visible {
  outline: 2px solid var(--color-explore-mid);
  outline-offset: 3px;
}

.cart-drawer__head {
  padding: 1.6rem 1.6rem 1.1rem;
}

.cart-drawer__label {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font: 800 12px/1 var(--font-kanit);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #6f645f;
}

.cart-drawer__label::after {
  content: '';
  flex: 1;
  height: 1px;
  background: currentColor;
  opacity: 0.3;
}

.cart-drawer__close {
  order: 9;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin: -0.6rem -0.5rem -0.6rem 0;
  border: 1px solid rgba(27, 18, 13, 0.25);
  border-radius: 50%;
  color: var(--color-ink);
  cursor: pointer;
  transition: all 0.3s;
}

.cart-drawer__close:hover {
  border-color: var(--color-brand-deep);
  background: var(--color-brand-deep);
  color: #fff;
}

.cart-drawer__title {
  margin: 1.1rem 0 0;
  font: 900 2.1rem/1.2 var(--font-serif);
  color: var(--color-brand-deep);
}

.cart-drawer__title em {
  font-style: normal;
  color: var(--color-explore);
}

.cart-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 0 1.6rem;
}

.cart-drawer__foot {
  margin: 0 1.6rem;
  padding: 1.2rem 0 1.6rem;
  border-top: 1px solid var(--color-brand-deep);
}

.cart-drawer__total {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.cart-drawer__total p {
  margin: 0;
  font: 800 12px/1 var(--font-kanit);
  letter-spacing: 0.2em;
  color: #6f645f;
}

.cart-drawer__total p span {
  display: block;
  margin-top: 0.55rem;
  padding-bottom: 3px;
  font: 400 12px/1 var(--font-sans);
  letter-spacing: 0.04em;
}

.cart-drawer__total b {
  font: 900 2rem/1 var(--font-serif);
  color: var(--color-brand-deep);
}

.cart-drawer__total b i {
  margin-right: 0.2rem;
  font: 500 13px var(--font-sans);
  font-style: normal;
}

.cart-drawer__acts {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1rem;
}

.cart-drawer__clear {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  height: 52px;
  padding: 0 1.1rem;
  border: 1px solid rgba(27, 18, 13, 0.3);
  border-radius: 999px;
  font-size: 14px;
  color: #6f645f;
  cursor: pointer;
  transition: all 0.3s;
}

.cart-drawer__clear:hover {
  border-color: var(--color-brand-deep);
  color: var(--color-brand-deep);
}

.cart-drawer__pay {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  height: 52px;
  padding: 0 6px 0 1.5rem;
  border-radius: 999px;
  background: var(--color-brand-deep);
  color: var(--color-paper);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.3s;
}

.cart-drawer__pay:hover {
  background: var(--color-explore);
}

.cart-drawer__pay i {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-paper);
  color: var(--color-brand-deep);
  transition: transform 0.3s;
}

.cart-drawer__pay:hover i {
  transform: translateX(3px);
}

.cart-drawer button:focus-visible,
.cart-drawer a:focus-visible {
  outline: 2px solid var(--color-explore-mid);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .cart-veil,
  .cart-drawer {
    animation: none !important;
  }
}
</style>
