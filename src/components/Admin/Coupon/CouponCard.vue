<template>
  <Sheet :open="open" @update:open="$emit('update:open', $event)">
    <SheetContent>
      <SheetHeader>
        <SheetTitle>
          {{ status === 'post' ? '新增優惠券' : '編輯優惠券' }}
        </SheetTitle>
        <p class="text-sm text-muted-foreground">
          {{ status === 'post' ? '請輸入優惠券資訊。' : '請編輯優惠券相關資訊。' }}
        </p>
      </SheetHeader>

      <div class="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        <!-- 優惠券標題 -->
        <div class="space-y-1">
          <label for="coupon_title" class="text-sm font-medium">
            優惠券標題<span class="text-destructive">*</span>
          </label>
          <Input
            id="coupon_title"
            type="text"
            placeholder="請輸入優惠券標題"
            v-model="tempCoupon.title"
          />
        </div>
        <!-- 優惠百分比 -->
        <div class="space-y-1">
          <label for="coupon_percent" class="text-sm font-medium">
            優惠券百分比<span class="text-destructive">*</span>
          </label>
          <Input
            id="coupon_percent"
            type="number"
            placeholder="請輸入優惠券百分比"
            v-model="tempCoupon.percent"
          />
        </div>
        <!-- 到期日 -->
        <div class="space-y-1">
          <label for="coupon_due_date" class="text-sm font-medium">
            優惠券到期日<span class="text-destructive">*</span>
          </label>
          <Input
            id="coupon_due_date"
            type="date"
            v-model="due_date"
          />
        </div>
        <!-- 折價券代碼 -->
        <div class="space-y-1">
          <label for="coupon_code" class="text-sm font-medium">
            優惠券代碼<span class="text-destructive">*</span>
          </label>
          <Input
            id="coupon_code"
            type="text"
            placeholder="請輸入優惠券的代碼"
            v-model="tempCoupon.code"
          />
        </div>
        <!-- 是否啟用 -->
        <div class="flex items-center gap-2">
          <Switch
            id="coupon_enabled"
            :model-value="!!tempCoupon.is_enabled"
            @update:model-value="tempCoupon.is_enabled = $event ? 1 : 0"
          />
          <label for="coupon_enabled" class="text-sm font-medium cursor-pointer">
            是否啟用此張優惠券
          </label>
        </div>
      </div>

      <SheetFooter>
        <Button variant="outline" @click="$emit('update:open', false)">取消</Button>
        <Button v-if="status === 'post'" @click="addNewCoupon">確認新增</Button>
        <Button v-else @click="editCoupon">確認編輯</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

<script>
import dayjs from 'dayjs';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';

export default {
  name: 'CouponCardComponent',
  components: {
    Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
    Button, Input, Switch,
  },
  props: {
    open: { type: Boolean, default: false },
    status: String,
    getCouponList: Function,
  },
  emits: ['update:open'],
  data() {
    return {
      due_date: '',
      tempCoupon: {
        title: '',
        percent: '',
        due_date: '',
        code: '',
        is_enabled: 0,
      },
    };
  },
  methods: {
    addNewCoupon() {
      this.tempCoupon.due_date = dayjs(this.due_date).unix();
      this.tempCoupon.percent = Number(this.tempCoupon.percent);
      this.tempCoupon.is_enabled = Number(this.tempCoupon.is_enabled);
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/coupon`;
      this.axios
        .post(requestUrl, { data: this.tempCoupon })
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            this.$swal(message);
            this.$emit('update:open', false);
            if (this.getCouponList) this.getCouponList();
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    editCoupon() {
      this.tempCoupon.due_date = dayjs(this.due_date).unix();
      this.tempCoupon.percent = Number(this.tempCoupon.percent);
      this.tempCoupon.is_enabled = Number(this.tempCoupon.is_enabled);
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/coupon/${this.tempCoupon.id}`;
      this.axios
        .put(requestUrl, { data: this.tempCoupon })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('成功編輯該張優惠券！');
            if (this.getCouponList) this.getCouponList();
            this.$emit('update:open', false);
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
    tempCoupon: {
      handler() {
        this.due_date = dayjs.unix(this.tempCoupon.due_date).format('YYYY-MM-DD');
      },
      deep: true,
    },
  },
};
</script>
