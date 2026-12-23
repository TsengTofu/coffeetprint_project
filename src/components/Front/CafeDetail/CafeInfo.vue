<template v-if="detail_data">
  <div class="info_wrapper mb-4">
    <div class="flex flex-col sm:flex-row gap-4">
      <SwiperModalComponent
        class="flex-1 min-w-0"
        :pic_list="cafe_image_list"
      />
      <div class="text-left flex-1 min-w-0">
        <h2 class="common_row_align font-bold">
          <p class="block rounded-2xl border border-black text-[1.2rem] w-fit py-[.2rem] px-2 mr-2">{{ detail_data.category }}</p>
          {{ detail_data.title }}
        </h2>
        <small>{{ detail_data.id }}</small>
        <p class="flex stars" v-if="detail_data.star_rate">
          版主評價
          <span role="img" class="flex" :aria-label="'評價 ' + parseInt(detail_data.star_rate) + ' 顆星'">
            <Star
              v-for="(n, index) in parseInt(detail_data.star_rate)"
              :key="'star_' + index"
              :size="16" fill="currentColor" class="text-yellow-400"
            />
            <Star
              v-for="(n, index) in parseInt(5 - detail_data.star_rate)"
              :key="'empty_' + index"
              :size="16" class="text-yellow-400"
            />
          </span>
        </p>
        <p class="common_row_align">
          <MapPin :size="16" />
          {{ detail_data.area }}｜台灣 <b>{{ detail_data.nearby }}</b>
        </p>
        <h6>【{{ detail_data.title }} 雙人套餐折價券內容】</h6>
        <p v-html="detail_data.content"></p>
        <div v-html="detail_data.note"></div>
        <div class="flex gap-4 items-baseline">
          <p class="text-base"><span>NT$ </span>{{ detail_data.origin_price }}</p>
          <p class="text-[2rem] font-bold text-brand"><span>NT$ </span>{{ detail_data.price }}</p>
        </div>
        <div class="common_row_align">
          <p>剩餘數量：{{ detail_data.num }} 張</p>
          <p
            v-if="item_qty === parseInt(detail_data.num)"
          >
            沒有更多數量囉！
          </p>
        </div>
        <!-- 數量的 input 如果可購買量大於 0 才顯示 -->
        <template v-if="parseInt(detail_data.num) > 0">
          <div class="flex items-center gap-0 my-3">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="減少數量"
              :disabled="item_qty === 1"
              @click="modifyNum('minus')"
            >
              <Minus :size="16" />
            </Button>
            <output class="w-14 text-center inline-block" aria-label="數量">{{ item_qty }}</output>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="增加數量"
              :disabled="item_qty === parseInt(detail_data.num)"
              @click="modifyNum('add')"
            >
              <Plus :size="16" />
            </Button>
          </div>
        </template>
        <template v-else>
          <Button variant="outline" class="my-3">貨到通知</Button>
        </template>
        <div class="flex items-center gap-2 mt-2">
          <Button class="gap-1" @click="addToCart(detail_data.id)">
            <ShoppingCart :size="16" />
            加入購物車
          </Button>
          <Button variant="outline" class="gap-1">
            <Heart :size="16" />
            加入收藏
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Star, MapPin, Minus, Plus, ShoppingCart, Heart } from 'lucide-vue-next';
import SwiperModalComponent from '../../Core/Swiper/SwiperModal.vue';
import { Button } from '@/components/ui/Button';
import { emitter } from '@/emitter';

export default {
  name: 'CafeInfoComponent',
  props: {
    detail_data: Object,
  },
  components: {
    Star, MapPin, Minus, Plus, ShoppingCart, Heart,
    SwiperModalComponent,
    Button,
  },
  data() {
    return {
      item_qty: 1,
      // 設定最後的圖片傳入
      cafe_image_list: [],
      isProcess: false,
    };
  },
  methods: {
    modifyNum(operation) {
      switch (operation) {
        case 'add':
          if (this.item_qty < Number(this.detail_data.num)) {
            this.item_qty += 1;
          }
          break;
        case 'minus':
          if (this.item_qty > 1) {
            this.item_qty -= 1;
          }
          break;
        default:
      }
    },
    // 加入購物車的按鈕
    addToCart(id) {
      if (this.isProcess) {
        return;
      }
      this.isProcess = true;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart`;
      this.axios
        .post(requestUrl, {
          data: {
            product_id: id,
            qty: this.item_qty,
          },
        })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('成功加入購物車！');
            // 更新的 modal 的購物車
            emitter.emit('updateCartList', Number(this.detail_data.num));
            this.isProcess = false;
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
  },
  watch: {
    detail_data() {
      const tempList = this.detail_data.imagesUrl || [];
      this.cafe_image_list = tempList.concat(this.detail_data.imageUrl);
    },
  },
  mounted() {
  },
};
</script>