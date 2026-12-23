<template>
  <div class="bg-bg-surface">
    <div
      class="p-0 h-[700px] bg-[url('@/assets/images/products.jpg')] bg-cover bg-no-repeat bg-bottom flex items-center justify-center relative after:content-[''] after:bg-top after:bg-[url('@/assets/images/wave.svg')] after:bg-cover after:bg-no-repeat after:block after:w-full after:h-[500px] after:absolute after:bottom-[-360px] after:z-[1] max-xs:h-[380px] max-xs:bg-[url('@/assets/images/products_s.jpg')] max-xs:after:bg-[url('@/assets/images/wave_s.svg')] max-xs:after:h-[110px] max-xs:after:bottom-[-70px]"
    >
      <div class="flex flex-col xs:flex-row items-center gap-2 xs:gap-3 px-6 xs:px-0 -translate-y-[150px] max-xs:-translate-y-[50px]">
        <p class="font-bold text-[1.4rem] xs:text-[2rem] text-white m-0 whitespace-nowrap">看看有哪些咖啡廳</p>
        <span class="font-bold text-[1.4rem] xs:text-[2rem] text-white bg-accent-green rounded-full py-1 px-5 inline-block animate-fade-in-up whitespace-nowrap">找個喜歡的角落</span>
      </div>
    </div>
    <div class="relative z-[5] pt-10">
      <!-- 篩選列在捲動過英雄圖後固定在頂部（top 對齊固定 Header 底部，避免與漢堡選單重疊） -->
      <div class="sticky top-[72px] z-[50] py-3">
        <CafeFilterBar :loading="cafeLoading" @update:filters="activeFilters = $event" />
      </div>
      <div class="mt-4">
        <CafeListComponent
          :filters="activeFilters"
          :show-default-toggle="false"
          @loading-change="cafeLoading = $event"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import CafeListComponent from '../../components/Front/CafeProduct/CafeList.vue';
import CafeFilterBar from '../../components/Front/CafeProduct/CafeFilterBar.vue';

const activeFilters = ref(null);
const cafeLoading = ref(false);
</script>
