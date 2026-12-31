<template>
  <div class="admin-card w-full max-w-5xl">
    <div class="flex items-center justify-between py-6 pb-4">
      <div class="flex items-center gap-1">
        <p class="text-brand-dark text-2xl font-extrabold m-0">優惠券清單</p>
        <Tag class="text-brand-dark" :size="24" />
      </div>
      <Button type="button" class="gap-1 rounded-full" @click="openAddModal">
        <Plus :size="16" /> 新增優惠券
      </Button>
    </div>
    <div class="overflow-x-auto">
    <Table class="mt-2">
      <TableHeader>
        <TableRow>
          <TableHead>編號</TableHead>
          <TableHead>折扣碼</TableHead>
          <TableHead>到期日</TableHead>
          <TableHead>是否啟用</TableHead>
          <TableHead>折扣百分比</TableHead>
          <TableHead>標題</TableHead>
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
        <template v-else-if="coupon_list.length === 0">
          <TableRow>
            <TableCell colspan="8" class="text-center text-muted-foreground py-10 text-sm">
              目前沒有優惠券資料
            </TableCell>
          </TableRow>
        </template>
        <template v-else>
          <TableRow
            v-for="(coupon, key) in coupon_list"
            :key="'coupon_' + key"
          >
            <TableCell>{{ coupon.id }}</TableCell>
            <TableCell>{{ coupon.code }}</TableCell>
            <TableCell>{{ $dayjs.unix(coupon.due_date).format('YYYY-MM-DD') }}</TableCell>
            <TableCell>
              <div class="flex items-center gap-2">
                <Switch :model-value="!!coupon.is_enabled" disabled />
                <span class="text-sm">是否啟用</span>
              </div>
            </TableCell>
            <TableCell>{{ coupon.percent }} %</TableCell>
            <TableCell>{{ coupon.title }}</TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                @click="setStatus('put', coupon)"
              >
                <Pencil :size="16" />
              </Button>
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                @click="targetItem = coupon; showConfirmModal = true"
              >
                <Trash2 :size="16" />
              </Button>
            </TableCell>
          </TableRow>
        </template>
      </TableBody>
    </Table>
    </div>
    <CouponCardComponent
      ref="modal"
      v-model:open="showCouponModal"
      :status="status"
      :getCouponList="getCouponList"
    />
    <ConfirmModalComponent
      v-model:open="showConfirmModal"
      @emit-delete="deleteCurrentCoupon"
    >
      <template v-slot:delete_item></template>
      <template v-slot:delete_content>
        <div></div>
      </template>
    </ConfirmModalComponent>
    <PaginationComponent
      :pagination_object="pagination"
      @emit-change-page="$emit('emit-get-coupons')"
    />
  </div>
</template>

<script>
import { toast } from 'vue-sonner';
import { Tag, Plus, Pencil, Trash2 } from 'lucide-vue-next';
import PaginationComponent from '../../Core/Modal/Pagination.vue';
import ConfirmModalComponent from '../../Core/Modal/ConfirmModal.vue';
import CouponCardComponent from './CouponCard.vue';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from '@/components/ui/Table';

export default {
  name: 'CouponListComponent',
  components: {
    Tag, Plus, Pencil, Trash2,
    PaginationComponent,
    ConfirmModalComponent,
    CouponCardComponent,
    Button,
    Switch,
    Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  },
  props: {
    coupon_list: Array,
    pagination: Object,
    getCouponList: Function,
    isLoading: { type: Boolean, default: false },
  },
  emits: ['emit-get-coupons'],
  data() {
    return {
      targetId: '',
      targetItem: {},
      status: '',
      showCouponModal: false,
      showConfirmModal: false,
    };
  },
  methods: {
    openAddModal() {
      this.setStatus('post', {});
      this.showCouponModal = true;
    },
    setStatus(axiosMethod, data) {
      this.status = axiosMethod;
      this.$refs.modal.tempCoupon = JSON.parse(JSON.stringify(data));
      if (axiosMethod === 'put') {
        this.showCouponModal = true;
      }
    },
    deleteCurrentCoupon() {
      this.targetId = this.targetItem.id;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/coupon/${this.targetId}`;
      this.axios.delete(requestUrl)
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            toast(message);
            this.$emit('emit-get-coupons');
          }
        })
        .catch(() => {
          toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
        });
    },
  },
};
</script>
