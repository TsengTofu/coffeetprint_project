<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="max-w-md">
      <DialogHeader>
        <DialogTitle>
          確定要刪除此項<slot name="delete_item"></slot>嗎？
        </DialogTitle>
      </DialogHeader>
      <div class="py-2">
        <p class="text-sm text-muted-foreground mb-2">品項相關資訊</p>
        <slot name="delete_content"></slot>
      </div>
      <DialogFooter>
        <Button variant="outline" @click="$emit('update:open', false)">取消</Button>
        <Button variant="destructive" @click="confirm">確認</Button>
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
const emit = defineEmits(['update:open', 'emit-delete']);

function confirm() {
  emit('emit-delete');
  emit('update:open', false);
}
</script>
