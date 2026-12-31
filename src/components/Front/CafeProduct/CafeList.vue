<template>
  <div :class="cardView === 'corner' ? 'w-full' : 'container mx-auto px-4'">
    <!-- 視圖切換（預設右上角，可由父層透過 showDefaultToggle=false 隱藏） -->
    <div v-if="showDefaultToggle" class="flex justify-end gap-2 mb-4" role="group" aria-label="視圖切換">
      <button
        type="button"
        :class="['p-1.5 rounded transition-colors cursor-pointer', viewMode === 'grid' ? 'bg-brand text-white' : 'bg-white text-gray-500 hover:bg-gray-100']"
        @click="viewMode = 'grid'"
        aria-label="格狀視圖"
        :aria-pressed="viewMode === 'grid'"
      >
        <LayoutGrid :size="20" />
      </button>
      <button
        type="button"
        :class="['p-1.5 rounded transition-colors cursor-pointer', viewMode === 'list' ? 'bg-brand text-white' : 'bg-white text-gray-500 hover:bg-gray-100']"
        @click="viewMode = 'list'"
        aria-label="列表視圖"
        :aria-pressed="viewMode === 'list'"
      >
        <List :size="20" />
      </button>
    </div>

    <ErrorState
      v-if="error"
      message="出了點錯誤，請稍後再嘗試，謝謝。"
      action-label="重新載入"
      @action="getCafeListData()"
    />
    <template v-else-if="viewMode === 'grid'">
      <div v-if="!loading && displayData.length === 0" class="py-20 flex flex-col items-center gap-4 text-center">
        <div class="w-48 h-48 rounded-2xl bg-surface-flat flex items-center justify-center text-muted-warm text-sm">
          插圖預留區
        </div>
        <p class="text-muted-warm text-sm">找不到符合條件的咖啡廳</p>
        <p class="text-muted-warm text-xs">試試調整篩選條件</p>
      </div>
      <ul
        v-else
        class="list-none m-0 p-0"
        :class="[
          enableMobileSwiper ? 'hidden md:grid' : 'grid',
          cardView === 'corner'
            ? 'grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8'
            : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
        ]"
      >
        <slot name="grid-intro" :viewMode="viewMode" :setViewMode="(m) => !isMobile && (viewMode = m)" :isMobile="isMobile" />
        <template v-if="loading">
          <LoadingComponent
            v-for="n in limit || 10"
            :key="'skeleton_' + n"
            view="grid"
          />
        </template>
        <CafeCard
          v-else
          v-for="(cafe, key) in displayData"
          :key="'cafe_' + key"
          :singleCafe="cafe"
          :isFavorite="favoriteList.includes(cafe.id)"
          :view="cardView"
        />
        <li v-if="cardView === 'corner' && !loading && displayData.length" class="max-lg:hidden">
          <RouterLink
            to="/products"
            class="group h-full flex flex-col justify-between rounded-md bg-brand-deep text-white p-5 hover:bg-explore transition-colors duration-300"
          >
            <span class="text-xl font-black leading-snug">還有更多<br />寶藏餐廳</span>
            <span class="flex items-center justify-center w-11 h-11 rounded-full border border-white/50 text-lg transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
          </RouterLink>
        </li>
      </ul>
    </template>
    <template v-else>
      <slot name="list-intro" :viewMode="viewMode" :setViewMode="(m) => !isMobile && (viewMode = m)" :isMobile="isMobile" />
      <ul
        class="list-none flex-wrap m-0 p-0"
        :class="enableMobileSwiper ? 'hidden md:flex' : 'flex'"
      >
        <template v-if="loading">
          <LoadingComponent
            v-for="n in 10"
            :key="'skeleton_' + n"
            view="list"
          />
        </template>
        <CafeCard
          v-else
          v-for="(cafe, key) in displayData"
          :key="'grid_' + key"
          :singleCafe="cafe"
          :isFavorite="favoriteList.includes(cafe.id)"
          view="list"
        />
      </ul>
    </template>

    <!-- 手機版：以圖為主的左右 Swiper（僅在 enableMobileSwiper 開啟時顯示） -->
    <div v-if="enableMobileSwiper && !error" class="md:hidden">
      <template v-if="loading">
        <div class="h-64 rounded-2xl bg-surface-flat animate-pulse"></div>
      </template>
      <swiper v-else :slides-per-view="1.35" :space-between="12" class="home-cafe-swiper">
        <swiper-slide v-for="(cafe, key) in displayData" :key="'mobile_swiper_' + key">
          <div
            class="relative rounded-2xl overflow-hidden h-60 cursor-pointer"
            @click="goToCafeDetail(cafe.id)"
          >
            <img
              :src="cafe.imageUrl || cafeDefaultImg"
              :alt="cafe.title"
              class="w-full h-full object-cover"
              @error="onSwiperImgError"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 via-55% to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 class="text-lg font-bold truncate mb-1">{{ cafe.title }}</h3>
              <div class="flex items-center justify-between">
                <p class="flex m-0" role="img" :aria-label="'評價 ' + parseInt(cafe.star_rate) + ' 顆星'">
                  <Star v-for="(n, i) in parseInt(cafe.star_rate)" :key="'s_' + i" :size="13" fill="currentColor" class="text-yellow-400" />
                  <Star v-for="(n, i) in 5 - parseInt(cafe.star_rate)" :key="'e_' + i" :size="13" class="text-yellow-400" />
                </p>
                <p class="m-0 text-base font-bold">$&thinsp;{{ cafe.price.toLocaleString() }}</p>
              </div>
            </div>
          </div>
        </swiper-slide>
      </swiper>
    </div>

    <Pagination
      v-if="!error && !limit"
      :pagination_object="pagination"
      @emit-change-page="getCafeListData"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { LayoutGrid, List, Star } from 'lucide-vue-next';
import axios from 'axios';
import { toast } from 'vue-sonner';
import SwiperCore, { Navigation } from 'swiper/core';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/swiper.scss';
import 'swiper/components/navigation/navigation.scss';
import CafeCard from '@/components/Front/Index/CafeProduct/CafeCard.vue';
import Pagination from '@/components/Core/Modal/Pagination.vue';
import LoadingComponent from '@/components/Core/Loading.vue';
import ErrorState from '@/components/Core/ErrorState.vue';
import LocalStorageSupport from '@/Support/LocalStorageSupport';
import { emitter } from '@/emitter';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';

SwiperCore.use([Navigation]);

const props = defineProps({
  limit: { type: Number, default: null },
  showDefaultToggle: { type: Boolean, default: true },
  filters: { type: Object, default: null },
  enableMobileSwiper: { type: Boolean, default: false },
  // 'grid' 一般格狀卡片；'corner' 首頁 #CORNER EVERYWHERE 的高低交錯卡片
  cardView: { type: String, default: 'grid' },
});

const router = useRouter();

function goToCafeDetail(id) {
  router.push(`/detail/${id}`);
}

function onSwiperImgError(e) {
  e.target.src = cafeDefaultImg;
}

const emit = defineEmits(['loading-change']);

const viewMode = ref('grid');
const isMobile = ref(false);
let mq = null;

function handleMqChange(e) {
  isMobile.value = e.matches;
  if (e.matches && props.cardView === 'grid') viewMode.value = 'list';
}

const productData = ref([]);

function applyFilters(list) {
  // TODO: 等 API 支援後啟用，目前全部回傳避免影響展示
  return list;
}

const displayData = computed(() => {
  const filtered = applyFilters(productData.value);
  return props.limit ? filtered.slice(0, props.limit) : filtered;
});
const pagination = ref({});
const favoriteList = ref([]);
const loading = ref(false);
const error = ref(false);

function getCafeListData(queryPage = 1) {
  loading.value = true;
  error.value = false;
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/products?page=${queryPage}`;
  axios.get(url)
    .then((response) => {
      if (response.data.success) {
        productData.value = response.data.products;
        pagination.value = response.data.pagination;
      } else {
        error.value = true;
      }
    })
    .catch(() => {
      error.value = true;
    })
    .finally(() => {
      loading.value = false;
    });
}

function toggleFavorite(id) {
  const idx = favoriteList.value.indexOf(id);
  if (idx !== -1) {
    favoriteList.value.splice(idx, 1);
    toast('已成功移除我的最愛！');
  } else {
    favoriteList.value.push(id);
    toast('已成功加入我的最愛！');
  }
}

watch(loading, (v) => emit('loading-change', v));

watch(favoriteList, () => {
  LocalStorageSupport('CoffeetPrintFavorite').saveItem(favoriteList.value);
}, { deep: true });

onMounted(() => {
  // enableMobileSwiper 時，行動裝置判定門檻改用 md 斷點（768px），與畫面上的 md:hidden Swiper 保持一致
  mq = window.matchMedia(props.enableMobileSwiper ? '(max-width: 767px)' : '(max-width: 524px)');
  isMobile.value = mq.matches;
  if (mq.matches && props.cardView === 'grid') viewMode.value = 'list';
  mq.addEventListener('change', handleMqChange);
  favoriteList.value = LocalStorageSupport('CoffeetPrintFavorite').getItem() || [];
  emitter.on('addToFavoriteList', toggleFavorite);
  getCafeListData();
});

onUnmounted(() => {
  if (mq) mq.removeEventListener('change', handleMqChange);
  emitter.off('addToFavoriteList', toggleFavorite);
});
</script>

<style scoped>
/* 手機輪播延伸到螢幕邊緣，下一張卡片自然露出 */
.home-cafe-swiper {
  overflow: visible;
}
</style>
