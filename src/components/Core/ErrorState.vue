<template>
  <div class="flex flex-col items-center justify-center py-24 text-center">
    <ServerCrash :size="64" class="text-gray-300 mb-4" />
    <p class="text-lg font-semibold text-gray-400">{{ message }}</p>
    <Button v-if="actionLabel" class="mt-4" @click="$emit('action')">
      {{ actionLabel }}
    </Button>
  </div>
</template>

<script setup>
import { ServerCrash } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';

defineProps({
  message: {
    type: String,
    default: '出了點錯誤，請稍後再嘗試，謝謝。',
  },
  actionLabel: {
    type: String,
    default: '',
  },
});

defineEmits(['action']);
</script>
