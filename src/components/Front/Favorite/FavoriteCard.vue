<template>
  <div
    class="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white cursor-pointer group animate-fade-in-up"
    :class="tiltClass"
    :style="{ animationDelay: index * 70 + 'ms' }"
    @click="addToCart(cafe.id)"
  >
    <!-- 圖片 -->
    <div class="relative h-[180px] overflow-hidden">
      <div
        class="w-full h-full bg-cover bg-center scale-100 group-hover:scale-110 transition-transform duration-500"
        :style="{ backgroundImage: 'url(' + cafe.imageUrl + ')' }"
      ></div>
      <!-- 分類圖示 -->
      <span :class="['absolute top-2 left-2 flex items-center justify-center w-8 h-8 rounded-full text-white shadow-sm', accentClass]">
        <Utensils v-if="cafe.category === '餐廳'" :size="15" />
        <Coffee v-else :size="15" />
      </span>
      <!-- 移除按鈕 -->
      <button
        type="button"
        class="absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full p-1 transition-colors"
        @click.stop="removeFromFavoriteList(cafe.id)"
        aria-label="移除收藏"
      >
        <X class="text-gray-500" :size="18" />
      </button>
    </div>

    <!-- 文字區 -->
    <div class="p-3">
      <p class="flex items-center text-xs text-gray-500 mb-1 m-0">
        <MapPin class="mr-0.5" :size="14" />
        台灣｜{{ cafe.area }}
      </p>
      <h5 class="font-bold text-[15px] text-brand-dark m-0 line-clamp-1">{{ cafe.title }}</h5>
      <div class="flex items-center justify-between mt-2">
        <p class="text-xs text-gray-500 m-0">
          NT$ <span class="font-bold text-brand">{{ cafe.price?.toLocaleString() }}</span>
        </p>
        <span class="text-xs font-semibold text-brand flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
          加入購物車
          <ShoppingCart :size="14" />
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import { X, MapPin, ShoppingCart, Utensils, Coffee } from 'lucide-vue-next';
import { emitter } from '@/emitter';

const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-0'];
const ACCENTS = ['bg-brand', 'bg-accent-green', 'bg-explore'];

export default {
  name: 'FavoriteCardComponent',
  components: { X, MapPin, ShoppingCart, Utensils, Coffee },
  props: {
    cafe: Object,
    index: { type: Number, default: 0 },
  },
  data() {
    return {
      isProcess: false,
    };
  },
  computed: {
    tiltClass() {
      return `${TILTS[this.index % TILTS.length]} hover:rotate-0 hover:-translate-y-1`;
    },
    accentClass() {
      return ACCENTS[this.index % ACCENTS.length];
    },
  },
  methods: {
    addToCart(id) {
      if (this.isProcess) return;
      this.isProcess = true;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart`;
      this.axios
        .post(requestUrl, { data: { product_id: id, qty: 1 } })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('成功加入購物車！');
            emitter.emit('updateCartList');
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
          this.isProcess = false;
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          this.isProcess = false;
        });
    },
    removeFromFavoriteList(id) {
      emitter.emit('updateFavoriteList', id);
    },
  },
};
</script>
