<template>
  <div class="pb-[50px] bg-bg-surface">
    <TopBannerComponent
      main_title="美食已在托盤上"
      vice_title="手刀結帳，找朋友聚餐啦！"
    />
    <div class="container relative z-[5] pt-8 max-xs:pt-0">
      <CheckoutStepComponent
        step="check_cart"
      />
      <div class="flex items-end flex-col">
        <CartListComponent
          :cart_list="cartStore.carts"
          :getCartList="cartStore.fetchCart"
          :final_total="Math.floor(cartStore.finalTotal)"
          :total="Math.floor(cartStore.total)"
        />
        <Button
          class="w-fit"
          :disabled="cartStore.count === 0"
          @click="directToFormPage"
        >
          填寫訂購資料
        </Button>
      </div>
    </div>
    <!-- 詳細資訊側邊欄 -->
    <Transition name="fade">
      <div
        v-if="showDetailModal"
        class="fixed inset-0 bg-black/50 z-[200]"
        @click="showDetailModal = false"
      ></div>
    </Transition>
    <Transition name="slide">
      <div
        v-if="showDetailModal"
        class="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[300] flex flex-col shadow-xl overflow-y-auto"
      >
        <div class="flex items-center justify-between px-4 py-3 border-b shrink-0">
          <h5 class="m-0 font-bold text-base">折價券詳細資訊</h5>
          <button type="button" class="p-1 hover:opacity-70" @click="showDetailModal = false">
            <X :size="18" />
          </button>
        </div>
        <div class="p-4 space-y-4">
          <img
            v-if="productDetail.imageUrl"
            :src="productDetail.imageUrl"
            :alt="productDetail.title"
            class="w-full h-48 object-cover rounded-lg"
          />
          <div>
            <p class="text-xs text-muted-foreground mb-1">{{ productDetail.category }}</p>
            <h6 class="font-bold text-lg">{{ productDetail.title }}</h6>
          </div>
          <div class="space-y-2 text-sm">
            <p v-if="productDetail.address"><span class="font-medium">餐廳地址：</span>{{ productDetail.address }}</p>
            <p v-if="productDetail.phone"><span class="font-medium">電話：</span>{{ productDetail.phone }}</p>
            <p v-if="productDetail.area"><span class="font-medium">地區：</span>{{ productDetail.area }}</p>
            <p v-if="productDetail.content"><span class="font-medium">折價券內容：</span>{{ productDetail.content }}</p>
            <p v-if="productDetail.note"><span class="font-medium">備註：</span>{{ productDetail.note }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import TopBannerComponent from '../../../components/Core/Layout/TopBanner.vue';
import CheckoutStepComponent from '../../../components/Front/Cart/CheckoutStep.vue';
import CartListComponent from '../../../components/Front/Cart/Data/CartList.vue';
import { X } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';
import { getProductById } from '../../../services/api';
import { useCartStore } from '@/stores/cart';
import { emitter } from '@/emitter';
import Swal from 'sweetalert2';

const router = useRouter();
const cartStore = useCartStore();

const productDetail = ref({});
const showDetailModal = ref(false);

function directToFormPage() {
  router.push('/cart/form');
}

async function getCurrentCafeData(productID) {
  try {
    const { data } = await getProductById(productID);
    if (data.success) {
      try {
        const parsed = JSON.parse(data.product.place_json);
        productDetail.value = { ...data.product, ...parsed.result };
      } catch {
        productDetail.value = { ...data.product };
      }
    } else {
      Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
    }
  } catch {
    Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
  }
}

onMounted(() => {
  cartStore.fetchCart();
  emitter.on('showCurrentCafe', (cafeID) => {
    getCurrentCafeData(cafeID);
    showDetailModal.value = true;
  });
  emitter.on('updateCartList', () => cartStore.fetchCart());
});

onUnmounted(() => {
  emitter.off('updateCartList');
  emitter.off('showCurrentCafe');
});
</script>
<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.slide-enter-active, .slide-leave-active { transition: transform 0.3s ease; }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
</style>