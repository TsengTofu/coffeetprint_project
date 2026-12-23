<template>
  <!-- Grid 視圖（垂直卡片） -->
  <li v-if="view === 'grid'" class="p-2 h-[320px]">
    <Card class="w-full rounded-2xl cursor-pointer p-0 gap-0 overflow-hidden h-full flex flex-col" @click="goToCafeDetail(singleCafe.id)">
      <div class="relative w-full h-[200px] overflow-hidden rounded-t-2xl">
        <div
          class="w-full h-full bg-top bg-cover scale-100 hover:scale-110 transition-transform duration-500"
          :style="{ backgroundImage: 'url(' + bgUrl + ')' }"
        ></div>
        <Badge class="absolute top-2.5 left-2.5 bg-white/80 text-foreground border-0 text-xs font-normal backdrop-blur-sm">
          {{ singleCafe.nearby }}
        </Badge>
        <Button
          size="sm"
          class="absolute top-2.5 right-2.5"
          :aria-label="isFavorite ? '從收藏移除 ' + singleCafe.title : '加入收藏 ' + singleCafe.title"
          :aria-pressed="isFavorite"
          @click.stop="addToFavorite(singleCafe.id)"
        >
          <Heart :size="16" :fill="isFavorite ? 'currentColor' : 'none'" />
        </Button>
      </div>
      <div class="p-3 flex flex-col flex-1">
        <div class="flex items-start flex-wrap mb-1">
          <b class="flex items-center justify-center w-[38px] h-[38px] rounded-full bg-[#212529] text-white mr-2 flex-shrink-0">
            <Utensils v-if="singleCafe.category === '餐廳'" :size="18" />
            <Coffee v-else :size="18" />
          </b>
          <div class="min-w-0 flex-1 overflow-hidden">
            <h5 class="text-left m-0 text-[16px] font-bold truncate">{{ singleCafe.title }}</h5>
            <p class="flex m-0" role="img" :aria-label="'評價 ' + parseInt(singleCafe.star_rate) + ' 顆星'">
              <Star v-for="(n, i) in parseInt(singleCafe.star_rate)" :key="'s_' + i" :size="13" fill="currentColor" class="text-yellow-400" />
              <Star v-for="(n, i) in 5 - parseInt(singleCafe.star_rate)" :key="'e_' + i" :size="13" class="text-yellow-400" />
            </p>
          </div>
        </div>
        <p class="flex items-center text-xs text-muted-foreground m-0 mt-1">
          <MapPin :size="11" class="shrink-0 mr-0.5" />
          台灣｜{{ singleCafe.area }}
        </p>
        <div class="flex items-center justify-between mt-[12px]">
          <p class="m-0 text-base font-bold text-brand">$&thinsp;{{ singleCafe.price.toLocaleString() }}</p>
          <button
            type="button"
            class="text-muted-foreground hover:text-brand transition-colors p-1 -mr-1"
            :aria-label="'加入購物車 ' + singleCafe.title"
            @click.stop="addToCart(singleCafe.id)"
          >
            <ShoppingCart :size="18" />
          </button>
        </div>
      </div>
    </Card>
  </li>

  <!-- List 視圖（水平卡片） -->
  <li v-else class="w-full sm:w-1/2 p-2 my-2 max-xs:my-1">
    <Card class="cursor-pointer p-0 gap-0 overflow-hidden" @click="goToCafeDetail(singleCafe.id)">
      <div class="flex">
        <div class="relative flex-1 max-xs:flex-none max-xs:w-[100px] overflow-hidden min-h-[140px] max-xs:min-h-[100px]">
          <div
            class="w-full h-full bg-top bg-cover scale-100 hover:scale-110 transition-transform duration-500 absolute inset-0"
            :style="{ backgroundImage: 'url(' + bgUrl + ')' }"
          ></div>
          <Badge class="absolute top-2.5 left-2.5 bg-white/80 text-foreground border-0 text-xs font-normal backdrop-blur-sm">
            {{ singleCafe.nearby }}
          </Badge>
          <Button
            size="sm"
            class="absolute top-2.5 right-2.5"
            :aria-label="isFavorite ? '從收藏移除 ' + singleCafe.title : '加入收藏 ' + singleCafe.title"
            :aria-pressed="isFavorite"
            @click.stop="addToFavorite(singleCafe.id)"
          >
            <Heart :size="16" :fill="isFavorite ? 'currentColor' : 'none'" />
          </Button>
        </div>
        <div class="flex-1 p-3 max-xs:p-2.5">
          <div class="flex items-center mb-2 overflow-hidden">
            <b class="flex items-center justify-center w-[38px] h-[38px] rounded-full bg-[#212529] text-white mr-2 flex-shrink-0">
              <Utensils v-if="singleCafe.category === '餐廳'" :size="18" />
              <Coffee v-else :size="18" />
            </b>
            <div class="min-w-0 flex-1 overflow-hidden">
              <h5 class="m-0 text-[16px] font-bold truncate">{{ singleCafe.title }}</h5>
              <p class="flex m-0" role="img" :aria-label="'評價 ' + parseInt(singleCafe.star_rate) + ' 顆星'">
                <Star v-for="(n, i) in parseInt(singleCafe.star_rate)" :key="'s_' + i" :size="13" fill="currentColor" class="text-yellow-400" />
                <Star v-for="(n, i) in 5 - parseInt(singleCafe.star_rate)" :key="'e_' + i" :size="13" class="text-yellow-400" />
              </p>
            </div>
          </div>
          <p class="flex items-center text-xs text-muted-foreground m-0 mb-1">
            <MapPin :size="11" class="shrink-0 mr-0.5" />
            台灣｜{{ singleCafe.area }}
          </p>
          <p class="text-sm text-justify overflow-hidden line-clamp-2 mb-2 max-xs:hidden" v-html="singleCafe.description"></p>
          <div class="flex items-center justify-between">
            <p class="m-0 text-base font-bold text-brand">$&thinsp;{{ singleCafe.price.toLocaleString() }}</p>
            <button
              type="button"
              class="text-muted-foreground hover:text-brand transition-colors p-1 -mr-1"
              :aria-label="'加入購物車 ' + singleCafe.title"
              @click.stop="addToCart(singleCafe.id)"
            >
              <ShoppingCart :size="18" />
            </button>
          </div>
        </div>
      </div>
    </Card>
  </li>
</template>

<script setup>
import { ref, watch } from 'vue';
import { Heart, Star, MapPin, ShoppingCart, Utensils, Coffee } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';
import axios from 'axios';
import Swal from 'sweetalert2';
import { emitter } from '@/emitter';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

const props = defineProps({
  singleCafe: Object,
  isFavorite: Boolean,
  view: {
    type: String,
    default: 'grid',
  },
});

const router = useRouter();
const isProcess = ref(false);
const bgUrl = ref('');

watch(() => props.singleCafe.imageUrl, (url) => {
  if (!url) { bgUrl.value = cafeDefaultImg; return; }
  const img = new Image();
  img.onload = () => { bgUrl.value = url; };
  img.onerror = () => { bgUrl.value = cafeDefaultImg; };
  img.src = url;
}, { immediate: true });

function goToCafeDetail(id) {
  router.push(`/detail/${id}`);
}

function addToCart(id) {
  if (isProcess.value) return;
  isProcess.value = true;
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart`;
  axios.post(url, { data: { product_id: id, qty: 1 } })
    .then((response) => {
      if (response.data.success) {
        Swal.fire({ title: '成功加入購物車！', toast: true, position: 'top-center', showConfirmButton: false, timer: 3000, timerProgressBar: true });
        emitter.emit('updateCartList');
      } else {
        Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      }
      isProcess.value = false;
    })
    .catch(() => {
      Swal.fire({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      isProcess.value = false;
    });
}

function addToFavorite(id) {
  emitter.emit('addToFavoriteList', id);
}
</script>
