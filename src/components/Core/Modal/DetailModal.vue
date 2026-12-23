<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="max-w-3xl">
      <DialogHeader>
        <DialogTitle>
          折價券名稱<slot name="cafe_coupon_name"></slot>
        </DialogTitle>
      </DialogHeader>
      <div class="py-2">
        <p class="text-sm text-muted-foreground mb-2">品項相關資訊</p>
        <slot name="cafe_content"></slot>
      </div>
      <DialogFooter>
        <Button @click="$emit('update:open', false)">確認</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup>
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';

defineProps({
  open: { type: Boolean, default: false },
});
defineEmits(['update:open']);
</script>
