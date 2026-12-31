<template>
  <div
    class="relative w-full p-0 z-[50] bg-bg-surface max-xs:-mt-5 before:content-[''] before:bg-top before:bg-[url('@/assets/images/wave.svg')] before:bg-cover before:bg-no-repeat before:block before:w-full before:h-[1200px] before:absolute before:top-[-160px] before:z-[4] max-xs:before:top-[-40px] max-xs:before:h-[270px] after:content-[''] after:bg-explore after:block after:w-full after:h-[300px] max-xs:after:hidden after:absolute after:bottom-0"
  >
    <div class="w-full max-w-6xl mx-auto px-4 relative z-[10] pb-48 max-xs:pt-[14px] max-xs:pb-16 max-xs:min-w-0 max-xs:overflow-hidden">
      <img
        src="@/assets/images/editor-recommend.svg"
        alt="#EDITOR RECOMMEND"
        class="block w-full max-w-3xl min-w-0 mx-auto py-10 select-none"
      />
      <div
        v-if="loading"
        class="promotion-swiper rounded-2xl bg-[#F0EBE6] p-4 md:p-12 animate-pulse"
      >
        <div class="h-48 bg-white/50 rounded-xl mb-4"></div>
        <div class="h-4 bg-white/50 rounded w-1/2 mx-auto"></div>
      </div>
      <div v-else-if="postList.length > 0" class="w-full min-w-0 overflow-hidden">
        <!-- 外層 padding 留出箭頭空間，同時讓卡片稍窄 -->
        <div class="relative px-14 md:px-16 max-xs:px-0 w-full">
          <!-- 箭頭絕對定位在卡片左右兩側、垂直置中；手機隱藏 -->
          <div class="absolute inset-0 flex items-center justify-between pointer-events-none max-xs:hidden">
            <button
              class="promotion-prev pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full border border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              class="promotion-next pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full border border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
          <swiper
            :slides-per-view="1"
            :loop="true"
            :pagination="{ clickable: true, el: '.promotion-pagination' }"
            :navigation="{ prevEl: '.promotion-prev', nextEl: '.promotion-next' }"
            :autoplay="{ delay: 8000, disableOnInteraction: false }"
            class="promotion-swiper rounded-2xl bg-[#F0EBE6]"
          >
            <swiper-slide v-for="(post, key) in postList" :key="'post_' + key">
              <div class="p-4 md:p-12">
                <CafePromotionCard :post_data="post" :index="key" />
              </div>
            </swiper-slide>
          </swiper>
        </div>
        <div class="promotion-pagination flex items-center justify-center gap-2 mt-6"></div>
      </div>
      <p v-else class="rounded-2xl bg-[#F0EBE6] py-24 text-center text-[#5B5450]">
        目前沒有推薦文章
      </p>
    </div>
  </div>
</template>

<script>
import SwiperCore, { Navigation, Pagination, Autoplay } from "swiper/core";
SwiperCore.use([Navigation, Pagination, Autoplay]);
</script>

<script setup>
import { ref, onMounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/swiper-bundle.min.css";
import axios from "axios";
import Swal from "sweetalert2";
import CafePromotionCard from "./CafePromotionCard.vue";

const postList = ref([]);
const loading = ref(false);

function getPostList() {
  loading.value = true;
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/articles?page=1`;
  axios
    .get(url)
    .then((response) => {
      postList.value = response.data.articles || [];
    })
    .catch(() => {
      Swal.fire({ title: "出了點錯誤，請稍後再嘗試，謝謝。", icon: "error" });
    })
    .finally(() => {
      loading.value = false;
    });
}

onMounted(() => {
  getPostList();
});
</script>

<style>
.promotion-pagination .swiper-pagination-bullet {
  width: 40px;
  height: 6px;
  border-radius: 3px;
  background: rgba(111, 78, 55, 0.25);
  opacity: 1;
  display: inline-block;
  margin: 0 4px;
  transition: background 0.3s;
}

.promotion-pagination .swiper-pagination-bullet-active {
  background: #6f4e37;
}
</style>
