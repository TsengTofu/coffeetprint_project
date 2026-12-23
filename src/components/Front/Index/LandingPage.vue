<template>
  <div
    class="z-[3] bg-[url('@/assets/images/index_bg.png')] block w-full min-h-screen bg-cover bg-center max-xs:bg-[url('@/assets/images/index_bg_s.jpg')] max-xs:min-h-screen flex flex-col"
  >
    <div class="text-white pt-[160px] max-xs:pt-[150px] text-center flex-1" data-aos="fade-down">
      <div class="main-title flex flex-col items-center justify-center text-[2.5rem] max-xs:text-[2rem] font-bold pt-[6rem] max-xs:pt-[1.5rem]">
        <div class="relative flex items-end justify-center w-full h-14 mb-3 pb-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="32"
            height="32"
            class="animate-pin-bounce mb-1"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0z"
              fill="white"
            />
          </svg>
          <div
            class="bg-black/20 rounded-full h-[14px] w-[14px] absolute bottom-0 [left:calc(50%-7px)] [transform:rotateX(55deg)] z-[-2] after:content-[''] after:rounded-full after:h-10 after:w-10 after:left-[-12px] after:top-[-12px] after:absolute after:animate-pin-pulsate after:opacity-0 after:shadow-[0_0_1px_2px_#89849b]"
          ></div>
        </div>
        尋找你的寧靜角落
      </div>
      <p class="text-white text-base mt-2">還在煩惱要去哪發呆、聚餐、放鬆嗎？</p>
      <Button
        class="mt-6 font-bold h-auto px-8 py-3 max-xs:px-12 max-xs:py-4 max-xs:text-lg"
        @click="directToPage('products')"
      >
        開始探索
      </Button>
    </div>
    <!-- Scroll indicator -->
    <div class="flex flex-col items-center pb-10 text-white/70 animate-bounce">
      <span class="text-xs tracking-widest uppercase mb-2">Scroll</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="m8 12 4 4 4-4"/>
      </svg>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { Button } from '@/components/ui/Button';

const router = useRouter();

function directToPage(pageName) {
  router.push(`/${pageName}`);
}
</script>
