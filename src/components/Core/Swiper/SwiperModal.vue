<template>
  <div class="w-full min-w-0 overflow-hidden">
      <!-- 第二個 swiper -->
      <swiper
        :style="{ '--swiper-navigation-color': '#fff', '--swiper-pagination-color': '#fff' }"
        :spaceBetween="0"
        :navigation="true"
        :thumbs="{ swiper: thumbsSwiper }"
        class="rounded-2xl w-full"
      >
        <swiper-slide
          v-for="(pic, key) in pic_list"
          :key="'pic_' + key"
        >
          <div class="w-full h-[400px] overflow-hidden">
            <img
              :src="pic"
              alt="咖啡廳主圖"
              class="w-full h-full object-cover"
            />
          </div>
        </swiper-slide>
      </swiper>
      <swiper
        @swiper="setThumbsSwiper"
        :spaceBetween="10"
        :slidesPerView="4"
        :freeMode="true"
        :watchSlidesVisibility="true"
        :watchSlidesProgress="true"
        class="mt-2"
      >
        <swiper-slide
          v-for="(pic, key) in pic_list"
          :key="'pic_' + key"
          class="rounded-lg overflow-hidden cursor-pointer opacity-60 transition-opacity duration-200 [&.swiper-slide-thumb-active]:opacity-100"
        >
          <img
            :src="pic"
            alt="咖啡廳主圖"
            class="w-full h-[72px] object-cover block"
          />
        </swiper-slide>
      </swiper>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue';

// Import Swiper styles
import 'swiper/swiper.scss';

import 'swiper/components/navigation/navigation.min.css';
import 'swiper/components/thumbs/thumbs.min.css';

// import Swiper core and required modules
import SwiperCore, {
  Navigation,
  Thumbs,
} from 'swiper/core';

// install Swiper modules
SwiperCore.use([Navigation,
  Thumbs]);

export default {
  name: 'SwiperModalComponent',
  props: {
    pic_list: Array,
  },
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      thumbsSwiper: null,
    };
  },
  methods: {
    setThumbsSwiper(swiper) {
      this.thumbsSwiper = swiper;
    },
  },
};
</script>
