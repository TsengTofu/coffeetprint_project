<template>
  <div
    class="relative w-full p-0 z-[50] bg-[#ece9e4] before:content-[''] before:bg-top before:bg-[url('@/assets/images/wave.svg')] before:bg-cover before:bg-no-repeat before:block before:w-full before:h-[150px] before:absolute before:top-[-120px] before:z-[-1] max-xs:before:h-[270px] max-xs:before:top-[-60px]"
  >
    <div class="max-w-6xl mx-auto px-4 py-6">
      <!-- 介紹卡注入 grid 第一格（佔兩欄寬） -->
      <CafeList :limit="8" :show-default-toggle="false" :enable-mobile-swiper="true">
        <template #list-intro="{ viewMode, setViewMode }">
          <div class="flex items-center justify-between px-4 pt-6 pb-4">
            <div>
              <p class="text-[10px] tracking-[0.3em] text-brand uppercase mb-4">Discover Cafes</p>
              <h2 class="text-4xl font-bold leading-tight mb-4">＃發現咖啡廳</h2>
              <p class="text-muted-foreground flex items-center gap-1.5 text-sm">
                <Coffee :size="16" />
                一起看看哪些咖啡廳有提供優惠券吧！
              </p>
              <div class="mt-6 w-12 h-px bg-brand"></div>
            </div>
            <button
              type="button"
              class="p-1.5 rounded transition-colors self-center flex-shrink-0 ml-4 bg-white text-gray-500 hover:bg-gray-100 cursor-pointer hidden md:block"
              @click="setViewMode('grid')"
              aria-label="格狀視圖"
            >
              <LayoutGrid :size="20" />
            </button>
          </div>
        </template>
        <template #grid-intro="{ viewMode, setViewMode }">
          <li class="p-2 col-span-2">
            <div
              class="h-full min-h-[200px] bg-brand rounded-2xl p-7 flex flex-col justify-between text-white overflow-hidden relative"
            >
              <!-- 右上角：只顯示切換到另一個模式的按鈕 -->
              <button
                type="button"
                class="absolute top-4 right-4 z-10 p-1.5 rounded transition-colors bg-transparent text-white/60 hover:bg-white/20 cursor-pointer hidden md:block"
                @click="setViewMode('list')"
                aria-label="列表視圖"
              >
                <List :size="18" />
              </button>
              <div class="relative z-10">
                <p class="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-3">Discover</p>
                <h3 class="text-3xl font-bold leading-tight mb-3">＃發現<br>咖啡廳</h3>
                <p class="text-sm opacity-75 leading-relaxed">
                  一起看看哪些咖啡廳<br>有提供優惠券吧！
                </p>
              </div>
              <!-- 裝飾用大 icon -->
              <Coffee
                :size="120"
                class="absolute right-[-16px] bottom-[-16px] opacity-10"
              />
            </div>
          </li>
        </template>
      </CafeList>
    </div>
  </div>
</template>

<script setup>
import { Coffee, LayoutGrid, List } from 'lucide-vue-next';
import CafeList from '@/components/Front/CafeProduct/CafeList.vue';
</script>
