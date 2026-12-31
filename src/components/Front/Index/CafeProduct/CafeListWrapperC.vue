<template>
  <div
    class="relative w-full z-[50] overflow-x-clip bg-sand pt-4 pb-10 before:content-[''] before:bg-[url('@/assets/images/wave_sand.svg')] before:pointer-events-none before:bg-top before:bg-cover before:bg-no-repeat before:block before:w-full before:h-[200px] before:absolute before:top-[-140px] before:left-0 before:z-[4] max-xs:before:top-[-60px] max-xs:before:h-[100px]"
  >
    <div class="max-w-home mx-auto px-4 relative z-[10]">
      <SectionHead label="發現咖啡廳" label-class="text-brand-deep">
        <template #title>
          <img
            src="@/assets/images/corner-everywhere.svg"
            alt="#CORNER EVERYWHERE"
            class="block w-[320px] max-xs:w-[262px] max-w-full select-none"
          />
        </template>
        <template #action>
          <RouterLink
            to="/products"
            class="group flex items-center gap-2 min-h-11 text-sm font-bold text-brand-deep max-xs:hidden"
          >
            看全部餐廳
            <ArrowRight :size="16" class="transition-transform group-hover:translate-x-1" />
          </RouterLink>
        </template>
      </SectionHead>
      <CafeList :limit="8" :show-default-toggle="false" :enable-mobile-swiper="true" card-view="corner" />
    </div>
    <Marquee class="relative z-[10] mt-14 max-xs:mt-10" />
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next';
import SectionHead from '../SectionHead.vue';
import Marquee from '../Marquee.vue';
import CafeList from '@/components/Front/CafeProduct/CafeList.vue';
</script>
