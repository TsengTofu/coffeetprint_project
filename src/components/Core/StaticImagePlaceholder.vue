<template>
  <div class="relative w-full h-full overflow-hidden">
    <Swiper
      v-if="images.length > 1"
      :slides-per-view="1"
      :space-between="10"
      navigation
      class="w-full h-full"
    >
      <SwiperSlide v-for="(img, i) in images" :key="'placeholder_' + i">
        <div class="w-full h-full bg-cover bg-center" :style="{ backgroundImage: `url(${img})` }" />
      </SwiperSlide>
    </Swiper>
    <div
      v-else
      class="w-full h-full bg-cover bg-center"
      :style="{ backgroundImage: images[0] ? `url(${images[0]})` : 'none' }"
    />
    <span class="absolute top-2 right-2 z-10 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full pointer-events-none">
      示意圖
    </span>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import SwiperCore, { Navigation } from 'swiper/core';
import 'swiper/swiper.scss';
import 'swiper/components/navigation/navigation.scss';

SwiperCore.use([Navigation]);

defineProps({
  images: {
    type: Array,
    default: () => [],
  },
});
</script>
