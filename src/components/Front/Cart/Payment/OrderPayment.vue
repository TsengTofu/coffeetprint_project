<template>
  <div>
    <div
      v-if="mode === 'complete'"
      class="w-full bg-explore text-white rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 mb-4"
    >
      <div class="flex items-center gap-3">
        <Check :size="28" />
        <div class="text-left">
          <p class="m-0 font-semibold text-lg">訂單已確認</p>
          <p class="m-0 text-sm opacity-90">
            訂單編號 <kbd class="px-1.5 py-0.5 rounded bg-white/20">{{ orderDetail.id }}</kbd>
          </p>
        </div>
      </div>
      <Button variant="secondary" as-child>
        <router-link to="/products">繼續探索咖啡廳</router-link>
      </Button>
    </div>
    <div class="rounded-lg border bg-card shadow-sm mt-4">
      <div class="flex items-center justify-between px-6 py-4 border-b">
        <h5 class="m-0 text-base font-semibold flex items-center gap-2">
          <div class="flex items-center gap-2" v-if="orderDetail.is_paid">
            <BadgeCheck class="text-green-600" :size="20" />已付款
            訂單 {{ orderDetail.id }}
          </div>
          <div class="flex items-center gap-2" v-else>
            <X class="text-red-500" :size="20" />未付款
            訂單{{ orderDetail.id }}
          </div>
        </h5>
        <div class="flex items-center gap-2">
          <Button variant="outline" @click="copyOrderID">複製訂單編號</Button>
          <Button v-if="!orderDetail.is_paid && mode !== 'complete'" class="gap-1" @click="goToPayment">
            付款結帳
            <ChevronRight :size="20" />
          </Button>
        </div>
      </div>
      <div class="p-6">
        <div class="flex flex-col md:flex-row gap-6">
          <div class="flex-1">
            <h4 class="text-base font-semibold mb-3">使用者資料</h4>
            <div v-if="user">
              <p>訂購人地址：{{ user.address }}</p>
              <p>訂購人信箱：{{ user.email }}</p>
              <p>訂購人姓名：{{ user.name }}</p>
              <p>訂購人電話：{{ user.tel }}</p>
            </div>
          </div>
          <div class="flex-1">
            <h4 class="text-base font-semibold mb-3">訂單內容</h4>
            <figcaption>結帳時間：{{ order_time }}</figcaption>
            <p>
              訂單總金額：NT$ <span>{{ Math.floor(orderDetail.total).toLocaleString() }}</span>
            </p>
            <div
              class="flex items-center gap-4 mb-4"
              v-for="(item, key) in product_list" :key="item + key"
            >
              <div class="w-1/4 shrink-0">
                <img
                  :src="orderDetail.products[item].product.imageUrl"
                  alt="購買品項的圖片"
                  class="w-full h-auto"
                >
              </div>
              <div>
                <p>
                  <span>{{ orderDetail.products[item].product.category }}</span>
                  {{ orderDetail.products[item].product.title }} 折價券
                  x {{ orderDetail.products[item].qty }} 張
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <input
        type="text"
        ref="order_id"
        v-model="orderDetail.id"
        class="opacity-0 absolute bottom-0"
      >
    </div>
  </div>
</template>

<script>
import { BadgeCheck, X, ChevronRight, Check } from 'lucide-vue-next';
import dayjs from 'dayjs';
import { Button } from '@/components/ui/Button';

export default {
  name: 'OrderPaymentComponent',
  components: { BadgeCheck, X, ChevronRight, Check, Button },
  props: {
    mode: {
      type: String,
      default: 'pending',
    },
  },
  data() {
    return {
      orderDetail: {},
      product_list: [],
      order_time: '',
      user: {},
      order_id: '',
    };
  },
  methods: {
    copyOrderID() {
      this.$refs.order_id.select();
      this.$refs.order_id.setSelectionRange(0, 99999);
      document.execCommand('copy');
    },
    getOrderDetail() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/order/${this.order_id}`;
      this.axios
        .get(requestUrl)
        .then((response) => {
          const { success, order } = response.data;
          const { user, products } = order;
          if (success) {
            this.orderDetail = order;
            this.order_time = dayjs.unix(this.orderDetail.create_at).format('YYYY-MM-DD h:mm:ss A');
            this.user = user;
            this.product_list = Object.keys(products);
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    goToPayment() {
      const oderId = this.$route.params.id;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/pay/${oderId}`;
      this.axios
        .post(requestUrl)
        .then((response) => {
          const { message, success } = response.data;
          if (success) {
            this.$swal(message);
            this.getOrderDetail(oderId);
            this.$router.push(`/order/complete/${oderId}`);
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
  },
  mounted() {
    this.order_id = this.$route.params.id;
    this.getOrderDetail();
  },
};
</script>
