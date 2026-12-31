<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="max-w-xl">
      <DialogHeader>
        <DialogTitle>編輯訂單</DialogTitle>
      </DialogHeader>
      <div class="py-2">
        <p>這邊會拿到這筆訂單的資料</p>
        <pre class="text-xs bg-muted p-2 rounded overflow-auto max-h-60">{{ tempOrder }}</pre>
      </div>
      <DialogFooter>
        <Button variant="outline" @click="$emit('update:open', false)">取消</Button>
        <Button v-if="status === 'post'" @click="addNewProduct">確認</Button>
        <Button v-else @click="editCurrentOrder">確認</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script>
import { toast } from 'vue-sonner';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';

export default {
  name: 'OrderCardComponent',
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
      tempOrder: {
        is_paid: '',
        total: '',
        user: {},
      },
    };
  },
  methods: {
    editCurrentOrder() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/order/${this.tempOrder.id}`;
      this.axios.put(requestUrl, { data: this.tempOrder })
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            toast(message);
            this.$emit('update:open', false);
          }
        })
        .catch(() => {
          toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
        });
    },
  },
};
</script>
