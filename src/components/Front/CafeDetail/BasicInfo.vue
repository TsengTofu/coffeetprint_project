<template>
  <div class="flex flex-col md:flex-row">
    <div class="flex-1 flex flex-col text-justify py-4 px-8">
      <h4>
        <a :href="basic_info.website" target="_blank">{{ detail_data.title }}</a>
      </h4>
      <div class="flex gap-4">
        <div class="flex">
          <p>網友評價</p>
          <p class="flex stars" role="img" :aria-label="'評價 ' + Math.floor(basic_info.rating) + ' 顆星'">
            <Star
              v-for="(n, index) in Math.floor(basic_info.rating)"
              :key="'star_' + index"
              :size="16" fill="currentColor" class="text-yellow-400"
            />
            <Star
              v-for="(n, index) in parseInt(5 - Math.floor(basic_info.rating))"
              :key="'empty_' + index"
              :size="16" class="text-yellow-400"
            />
          </p>
        </div>
        <p>
          價位等級
          <span v-for="(level, key) in basic_info.price_level" :key="'level_' + key">$</span>
        </p>
      </div>
     <div class="flex gap-4">
        <p class="common_row_align">
          <Phone :size="16" />
          電話：{{ basic_info.formatted_phone_number }}
        </p>
        <p class="common_row_align">
          <Home :size="16" />
          地址：{{ basic_info.formatted_address }}
        </p>
     </div>
      <p v-html="detail_data.description"></p>
      <table class="w-full text-sm mt-2">
        <thead>
        </thead>
        <tbody>
          <tr v-for="(hour, key) in basic_info.opening_hours" :key="'hour' + key">
            <td>
              星期{{ hour.days }}
            </td>
            <td>
              {{ hour.time }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="reviewer_swiper flex-1 min-w-0">
      <!--  NOTE  這邊要注意一下 CallAPI 次數 -->
      <StaticImagePlaceholder
        v-if="!enableGooglePhotos"
        :images="placeholderPhotos"
        class="block min-h-[300px] max-h-[580px] h-[40vw]"
      />
      <swiper v-else
        :slides-per-view="1"
        :space-between="50"
        navigation
        @swiper="onSwiper"
        @slideChange="onSlideChange"
      >
        <swiper-slide v-for="(photo, key) in basic_info.photos" :key="'photo_' + key">
          <div
            class="bg-cover bg-center min-h-[300px] max-h-[580px] h-[40vw] relative"
            :style="{
              backgroundImage:
                'url(' +
                'https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photoreference=' +
                photo.photo_reference +
                '&key=' + googleMapKey +
                ')',
            }"
          >
          <!-- TODO  這邊要把超過的字串隱藏 -->
            <p
              v-html="'Photo Credit - ' + photo.html_attributions[0]"
              class="bg-black/40 text-white text-[13px] font-bold w-full absolute bottom-0 right-0 p-2 m-0"
            ></p>
          </div>
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<script>
import { Star, Phone, Home } from 'lucide-vue-next';
// Swiper 相關
import SwiperCore, {
  Navigation, A11y,
} from 'swiper';
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue';

// Import Swiper styles
import 'swiper/swiper.scss';
import 'swiper/components/navigation/navigation.scss';

import StaticImagePlaceholder from '@/components/Core/StaticImagePlaceholder.vue';
import placeholderPhoto1 from '@/assets/images/cafe_default/cafe_default.jpg';
import placeholderPhoto2 from '@/assets/images/cafe_default/cafe_default_2.jpg';
import placeholderPhoto3 from '@/assets/images/cafe_default/cafe_default_3.jpg';

// install Swiper modules
SwiperCore.use([Navigation, A11y]);

export default {
  name: 'BasicInfoComponent',
  props: {
    basic_info: Object,
    //  FIXME  這個傳了很多層，之後要回來修正
    detail_data: Object,
  },
  components: {
    Star, Phone, Home,
    Swiper,
    SwiperSlide,
    StaticImagePlaceholder,
  },
  data() {
    return {
      weekdays_opening_hour: [],
      googleMapKey: import.meta.env.VITE_GOOGLE_MAP_API_KEY,
      enableGooglePhotos: import.meta.env.VITE_ENABLE_GOOGLE_PHOTOS === 'true',
      placeholderPhotos: [placeholderPhoto1, placeholderPhoto2, placeholderPhoto3],
    };
  },
  methods: {
    onSwiper() {},
    onSlideChange() {},
  },
  mounted() {},
};
</script>
