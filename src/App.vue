<template>
  <router-view />
  <!-- 全站提示訊息（shadcn 用的 Sonner） -->
  <Toaster position="top-center" :duration="2800" :visible-toasts="2" />
</template>

<script setup>
import { Toaster } from 'vue-sonner';
import 'vue-sonner/style.css';
</script>
