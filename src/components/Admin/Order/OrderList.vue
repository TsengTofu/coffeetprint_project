<template>
  <div class="admin-card w-full max-w-5xl">
    <div class="overflow-x-auto">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>訂單編號</TableHead>
          <TableHead>是否付款</TableHead>
          <TableHead>付款日期</TableHead>
          <TableHead>訂單總金額</TableHead>
          <TableHead>詳細資訊</TableHead>
          <TableHead>建立時間</TableHead>
          <TableHead>編輯</TableHead>
          <TableHead>刪除</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <template v-if="isLoading">
          <TableRow v-for="i in 5" :key="'sk_' + i">
            <TableCell v-for="j in 8" :key="j">
              <div class="h-4 bg-gray-100 rounded animate-pulse" />
            </TableCell>
          </TableRow>
        </template>
        <template v-else-if="order_list.length === 0">
          <TableRow>
            <TableCell colspan="8" class="text-center text-muted-foreground py-10 text-sm">
              目前的訂單列表是空的，請多推廣自己的網站
            </TableCell>
          </TableRow>
        </template>
        <template v-else>
          <TableRow
            v-for="(order, key) in order_list"
            :key="'order_' + key"
          >
            <TableCell>{{ order.id }}</TableCell>
            <TableCell>
              <span :class="order.is_paid ? 'badge-paid' : 'badge-unpaid'">
                {{ order.is_paid ? '已付款' : '未付款' }}
              </span>
            </TableCell>
            <TableCell v-if="order.is_paid">
              {{ $dayjs.unix(order.paid_date).format('YYYY-MM-DD') }}
            </TableCell>
            <TableCell v-else>/</TableCell>
            <TableCell>NT$ {{ order.total.toLocaleString() }}</TableCell>
            <TableCell>
              <Button
                size="sm"
                @click="setStatus('get', order)"
              >詳細內容</Button>
            </TableCell>
            <TableCell>{{ $dayjs.unix(order.create_at).format('YYYY-MM-DD') }}</TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                @click="setStatus('put', order)"
              >
                <Pencil :size="16" />
              </Button>
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                @click="targetItem = order; showConfirmModal = true"
              >
                <Trash2 :size="16" />
              </Button>
            </TableCell>
          </TableRow>
        </template>
      </TableBody>
    </Table>
    </div>
    <ConfirmModalComponent
      v-model:open="showConfirmModal"
      @emit-delete="deleteCurrentProduct(targetId)"
    >
      <template v-slot:delete_item>
        訂單：{{ targetItem.id }}
      </template>
      <template v-slot:delete_content>
        <div class="text-sm space-y-1">
          <p>是否已付款：{{ targetItem.is_paid }}</p>
          <p>總金額：{{ targetItem.total }}</p>
          <p>數量：{{ targetItem.num }}</p>
        </div>
      </template>
    </ConfirmModalComponent>
    <OrderCardComponent
      ref="order_modal"
      v-model:open="showOrderModal"
      :status="status"
    />
    <OrderDetailCardComponent
      ref="order_detail_modal"
      v-model:open="showOrderDetailModal"
      :status="status"
    />
    <PaginationComponent
      :pagination_object="pagination"
      @emit-change-page="getData"
    />
  </div>
</template>

<script>
import { Pencil, Trash2 } from 'lucide-vue-next';
import OrderCardComponent from './OrderCard.vue';
import ConfirmModalComponent from '../../Core/Modal/ConfirmModal.vue';
import PaginationComponent from '../../Core/Modal/Pagination.vue';
import OrderDetailCardComponent from './OrderDetailCard.vue';
import { Button } from '@/components/ui/Button';
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from '@/components/ui/Table';

export default {
  name: 'OrderListComponent',
  components: {
    Pencil, Trash2,
    OrderCardComponent,
    ConfirmModalComponent,
    PaginationComponent,
    OrderDetailCardComponent,
    Button,
    Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  },
  props: {
    order_list: Array,
    pagination: Object,
    isLoading: { type: Boolean, default: false },
  },
  emits: ['getOrderList'],
  data() {
    return {
      targetItem: {},
      targetId: '',
      orderList: this.order_list,
      status: '',
      showOrderModal: false,
      showOrderDetailModal: false,
      showConfirmModal: false,
    };
  },
  methods: {
    setStatus(axiosMethod, data) {
      this.status = axiosMethod;
      this.$refs.order_modal.tempOrder = JSON.parse(JSON.stringify(data));
      this.$refs.order_detail_modal.currentOrder = JSON.parse(JSON.stringify(data));
      if (axiosMethod === 'get') {
        this.showOrderDetailModal = true;
      } else if (axiosMethod === 'put') {
        this.showOrderModal = true;
      }
    },
    getData() {
      this.$emit('getOrderList');
    },
    deleteCurrentProduct() {
      let newIndex = 0;
      this.targetId = this.targetItem.id;
      this.orderList.forEach((item, key) => {
        if (this.targetId === item.id) {
          newIndex = key;
        }
      });
      this.deleteProductAPI();
      this.orderList.splice(newIndex, 1);
    },
    deleteProductAPI() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/order/${this.targetId}`;
      this.axios
        .delete(requestUrl)
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('有正常刪除啦');
            this.$emit('getOrderList');
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
  },
};
</script>
