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

// TODO: 串接完成後移除此假資料區塊
const MOCK_ARTICLES = [
  {
    id: "mock-1",
    title: "不限時咖啡廳",
    description:
      "找朋友瞎聊卻找不到好地點嗎？<br>總是煩惱低消或是有沒有插座的問題嗎？<br>開會、討論報告，總是找不到適合的嗎？<br>你想要的這裡通通有～",
    suggestion: "不限時｜不開放提前預約",
    cafe_name: "Homey Cafe",
    area: "台北",
    nearby: "忠孝復興站",
    author: "Rita Wang",
    avatar: "https://i.pravatar.cc/150?img=47",
    imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    tag: ["工作去處", "躲避同事", "食物美味", "pets 寵物咖啡廳"],
    isPublic: true,
    create_at: 1700000000,
  },
  {
    id: "mock-2",
    title: "寵物友善咖啡廳",
    description:
      "帶著毛孩一起來喝咖啡！<br>這裡的店員都超愛動物的～<br>寬敞的空間讓你的貓咪狗狗都能自在活動。<br>每週六還有寵物同樂會！",
    suggestion: "寵物友善｜戶外座位區",
    cafe_name: "Paw Coffee",
    area: "台中",
    nearby: "審計新村",
    author: "Leo Chen",
    avatar: "https://i.pravatar.cc/150?img=12",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    tag: ["放鬆去處", "寵物同行", "work 工作咖啡廳"],
    isPublic: true,
    create_at: 1700100000,
  },
];

function getPostList() {
  loading.value = true;
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/articles?page=1`;
  axios
    .get(url)
    .then((response) => {
      // TODO: 串接完成後移除 MOCK_ARTICLES，直接用 response.data.articles
      postList.value = [
        ...(response.data.articles || []),
        // ...MOCK_ARTICLES
      ];
    })
    .catch(() => {
      // TODO: 串接完成後移除 MOCK_ARTICLES fallback
      postList.value = MOCK_ARTICLES;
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
