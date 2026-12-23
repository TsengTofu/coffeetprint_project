<template>
  <!-- Grid 視圖骨架 -->
  <li v-if="view === 'grid'" class="p-2 animate-pulse">
    <div class="rounded-2xl overflow-hidden border">
      <div class="w-full h-[200px] bg-brand-light"></div>
      <div class="p-3 space-y-2">
        <div class="h-4 bg-brand-light rounded w-3/4"></div>
        <div class="h-3 bg-brand-light rounded w-1/2"></div>
        <div class="h-8 bg-brand-light rounded w-full mt-2"></div>
      </div>
    </div>
  </li>

  <!-- List 視圖骨架 -->
  <li v-else class="w-full animate-pulse">
    <div class="rounded-2xl overflow-hidden border flex">
      <div class="flex-1 min-h-[180px] bg-brand-light"></div>
      <div class="flex-1 p-3 space-y-2">
        <div class="h-4 bg-brand-light rounded w-3/4"></div>
        <div class="h-3 bg-brand-light rounded w-1/2"></div>
        <div class="h-3 bg-brand-light rounded w-full"></div>
        <div class="h-8 bg-brand-light rounded w-1/3 mt-2"></div>
      </div>
    </div>
  </li>
</template>

<script setup>
defineProps({
  view: {
    type: String,
    default: 'grid',
  },
});
</script>
