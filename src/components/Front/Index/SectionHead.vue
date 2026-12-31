<template>
  <!-- 首頁各段共用的標題列：左邊標題、右邊操作 -->
  <div class="flex items-end justify-between gap-6 mb-6 max-xs:mb-5" data-aos="fade-up">
    <div class="min-w-0">
      <p class="m-0 mb-1.5 text-xs font-bold tracking-[0.12em]" :class="labelClass">{{ label }}</p>
      <h2 class="m-0"><slot name="title" /></h2>
    </div>
    <div class="flex items-center gap-3 shrink-0"><slot name="action" /></div>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  labelClass: { type: String, default: 'text-brand-deep' },
});
</script>
