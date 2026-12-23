<template>
  <li
    v-for="(city, key) in areaDataList"
    :key="'city_' + key"
    class="w-1/2 md:w-1/4 cursor-pointer"
    data-aos="zoom-in"
    :data-aos-duration="key * 300"
  >
    <div class="border-0 rounded-lg">
      <div class="m-4">
        <img :src="city.city_image_url" @error="onImgError" class="w-full h-auto rounded-lg" alt="城市主圖" />
      </div>
      <h5 class="flex items-center gap-1 mx-4 mb-4 text-white font-bold">
        <MapPin :size="20" />
        {{ city.city }}
      </h5>
    </div>
  </li>
</template>

<script setup>
import { MapPin } from 'lucide-vue-next';
import taipeiImg from '@/assets/images/city/taipei.png';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';

const areaDataList = [
  { city: '台北', city_image_url: taipeiImg },
  { city: '桃園', city_image_url: cafeDefaultImg },
  { city: '台中', city_image_url: cafeDefaultImg },
  { city: '新北', city_image_url: cafeDefaultImg },
];

function onImgError(e) {
  e.target.src = cafeDefaultImg;
}
</script>
