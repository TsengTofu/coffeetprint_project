<template>
  <div>
    <Form>
      <div class="flex">
        <Field
          id="coupon_code"
          name="coupon_code"
          type="text"
          class="flex h-9 w-full rounded-l-md rounded-r-none border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          placeholder="請輸入折扣碼"
          rules="required"
          v-model="coupon_code"
          aria-label="coupon_code"
        />
        <Button
          type="button"
          class="rounded-l-none"
          :disabled="coupon_code === ''"
          @click="getDiscount"
        >
          套用
        </Button>
      </div>
    </Form>
    <p
      v-if="coupon_status === 'success'"
      class="flex items-center gap-1.5 mt-2 pl-2 border-l-4 border-explore text-explore text-sm"
    >
      <Check :size="16" />{{ coupon_message }}
    </p>
    <p
      v-else-if="coupon_status === 'error'"
      class="flex items-center gap-1.5 mt-2 pl-2 border-l-4 border-destructive text-destructive text-sm"
    >
      <X :size="16" />{{ coupon_message }}
    </p>
  </div>
</template>

<script>
import { Check, X } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';
import { emitter } from '@/emitter';

export default {
  name: 'UseCouponComponent',
  components: { Button, Check, X },
  data() {
    return {
      coupon_code: '',
      coupon_status: null,
      coupon_message: '',
    };
  },
  methods: {
    getDiscount() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/coupon`;
      this.axios.post(requestUrl, { data: { code: this.coupon_code } })
        .then((response) => {
          const { success, message } = response.data;
          this.coupon_message = message;
          if (success) {
            this.coupon_status = 'success';
            emitter.emit('updateCartList');
          } else {
            this.coupon_status = 'error';
          }
        }).catch(() => {
          this.coupon_status = 'error';
          this.coupon_message = '出了點錯誤，請稍後再嘗試，謝謝。';
        });
    },
  },
};
</script>
