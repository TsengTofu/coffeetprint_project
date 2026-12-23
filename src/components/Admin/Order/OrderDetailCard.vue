<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="max-w-2xl">
      <DialogHeader>
        <DialogTitle>訂單詳細內容</DialogTitle>
        <p class="text-sm text-muted-foreground">編號 {{ currentOrder.id }}</p>
      </DialogHeader>
      <div class="py-2 space-y-2 text-sm max-h-96 overflow-y-auto">
        <p>日期：{{ currentOrder.create_at }}</p>
        <p>是否付款：{{ currentOrder.is_paid }}</p>
        <p>顧客留言：{{ currentOrder.message }}</p>
        <p>付款日期：{{ currentOrder.paid_date }}</p>
        <p>最終金額：{{ currentOrder.total }}</p>
        <div v-if="currentOrder.user">
          <p class="font-medium">使用者相關：</p>
          <p>{{ currentOrder.user.name }}</p>
          <p>{{ currentOrder.user.email }}</p>
          <p>{{ currentOrder.user.tel }}</p>
        </div>
        <div v-if="currentOrder.products">
          <p class="font-medium mt-2">產品：</p>
          <div
            v-for="(product, key) in currentOrder.products"
            :key="'product_' + key"
            class="border rounded p-2 mt-1"
          >
            <p>數量：{{ product.qty }}</p>
            <p>分類：{{ product.product.category }}</p>
            <p>名稱：{{ product.product.title }}</p>
            <p>小計：{{ product.final_total }}</p>
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button @click="$emit('update:open', false)">確認</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script>
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';

export default {
  name: 'OrderDetailCardComponent',
  components: {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, Button,
  },
  props: {
    open: { type: Boolean, default: false },
    status: String,
  },
  emits: ['update:open'],
  data() {
    return {
      currentOrder: {},
    };
  },
};
</script>
