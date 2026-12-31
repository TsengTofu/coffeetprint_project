<template>
  <div
    class="relative w-full p-0 z-[50] bg-bg-surface max-xs:bg-[#ECE9E4] max-xs:-mt-5 before:content-[''] before:bg-top before:bg-[url('@/assets/images/wave.svg')] before:pointer-events-none before:bg-cover before:bg-no-repeat before:block before:w-full before:h-[1200px] before:absolute before:top-[-160px] before:z-[4] max-xs:before:top-[-40px] max-xs:before:h-[270px] after:content-[''] after:bg-explore after:block after:w-full after:h-[300px] max-xs:after:hidden after:absolute after:bottom-0"
  >
    <div class="w-full max-w-home mx-auto px-4 relative z-[10] pb-32 max-xs:pt-[14px] max-xs:pb-16">
      <SectionHead label="編輯嚴選" class="pt-4">
        <template #title>
          <img
            src="@/assets/images/editor-recommend.svg"
            alt="#EDITOR RECOMMEND"
            class="block w-[300px] max-xs:w-[240px] max-w-full select-none"
          />
        </template>
        <template #action>
          <template v-if="postList.length > 1">
            <div class="promotion-pagination font-kanit font-black text-sm tracking-[0.15em] text-brand-deep mr-1 max-xs:mr-0" aria-hidden="true"></div>
            <button
              aria-label="上一篇推薦"
              class="promotion-prev max-xs:hidden flex items-center justify-center w-10 h-10 rounded-full border border-brand-deep/30 text-brand-deep hover:bg-brand-deep hover:text-white transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              aria-label="下一篇推薦"
              class="promotion-next max-xs:hidden flex items-center justify-center w-10 h-10 rounded-full border border-brand-deep/30 text-brand-deep hover:bg-brand-deep hover:text-white transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </template>
        </template>
      </SectionHead>
      <div
        v-if="loading"
        class="promotion-swiper rounded-[32px] bg-paper p-4 md:p-12 animate-pulse"
      >
        <div class="h-48 bg-sand rounded-xl mb-4"></div>
        <div class="h-4 bg-sand rounded w-1/2 mx-auto"></div>
      </div>
      <div v-else-if="postList.length > 0" class="promotion-stage">
        <div class="relative w-full">
          <swiper
            :slides-per-view="1"
            :space-between="56"
            :loop="postList.length > 1"
            :pagination="fraction"
            :navigation="{ prevEl: '.promotion-prev', nextEl: '.promotion-next' }"
            :a11y="{ prevSlideMessage: '上一篇推薦', nextSlideMessage: '下一篇推薦', paginationBulletMessage: '第 {{index}} 篇推薦' }"
            :autoplay="autoplay"
            class="promotion-swiper"
          >
            <swiper-slide v-for="(post, key) in postList" :key="'post_' + key">
              <div class="h-full max-sm:rounded-3xl max-sm:bg-paper max-sm:p-4 max-sm:shadow-[0_18px_40px_-24px_rgba(75,45,25,0.35)]">
                <CafePromotionCard :post_data="post" :index="key" />
              </div>
            </swiper-slide>
          </swiper>
        </div>
      </div>
      <p v-else class="rounded-[32px] bg-paper py-24 text-center text-[#5B5450]">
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
import { toast } from "vue-sonner";
import SectionHead from "../SectionHead.vue";
import CafePromotionCard from "./CafePromotionCard.vue";

// 滑鼠移入時暫停；系統設定「減少動態效果」時不自動輪播
const autoplay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ? false
  : { delay: 8000, disableOnInteraction: false, pauseOnMouseEnter: true };

const pad = (n) => String(n).padStart(2, "0");
const fraction = {
  el: ".promotion-pagination",
  type: "fraction",
  formatFractionCurrent: pad,
  formatFractionTotal: pad,
};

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
      toast.error("出了點錯誤，請稍後再嘗試，謝謝。");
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
/* 整個視窗寬度都看得到左右兩側的卡片，但不會產生橫向捲軸 */
.promotion-stage {
  margin-inline: calc(50% - 50vw);
  padding-inline: calc(50vw - 50%);
  padding-bottom: 1rem;
  overflow-x: clip;
}

.promotion-swiper.swiper-container {
  overflow: visible;
}

.promotion-swiper .swiper-slide {
  height: auto;
  opacity: 0.55;
  transition: opacity 0.4s ease;
}

.promotion-swiper .swiper-slide-active {
  opacity: 1;
}

.promotion-pagination {
  position: static;
  width: auto;
}

.promotion-pagination .swiper-pagination-total {
  opacity: 0.55;
}
</style>
