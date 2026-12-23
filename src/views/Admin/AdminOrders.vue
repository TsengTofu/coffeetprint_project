<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-1">
        <p class="text-brand-dark text-2xl font-extrabold m-0">訂單管理</p>
        <ReceiptText class="text-brand-dark" :size="24" />
      </div>
      <Button
        type="button"
        variant="destructive"
        class="gap-1"
        @click="clearAllOrders"
      >
        <Trash :size="14" /> 清除所有訂單
      </Button>
    </div>
    <OrderListComponent
      :order_list="order_list"
      :pagination="pagination"
      :is-loading="isLoading"
      @get-order-list="getOrderList"
    />
  </div>
</template>

<script>
import { ReceiptText, Trash } from 'lucide-vue-next';
import OrderListComponent from '../../components/Admin/Order/OrderList.vue';
import { Button } from '@/components/ui/Button';

export default {
  name: 'AdminOrders',
  components: {
    ReceiptText, Trash,
    OrderListComponent,
    Button,
  },
  data() {
    return {
      isLoading: true,
      order_list: [],
      pagination: {},
    };
  },
  methods: {
    clearAllOrders() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/orders/all`;
      this.axios.delete(requestUrl)
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            this.$swal(message);
            this.getOrderList();
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    getOrderList() {
      this.isLoading = true;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/orders?page=1`;
      this.axios.get(requestUrl)
        .then((response) => {
          const { success, pagination, orders } = response.data;
          if (success) {
            this.order_list = orders;
            this.pagination = pagination;
          }
        }).catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        }).finally(() => {
          this.isLoading = false;
        });
    },
  },
  mounted() {
    this.getOrderList();
  },
};
</script>
