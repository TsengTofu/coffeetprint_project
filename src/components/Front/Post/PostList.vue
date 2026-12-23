<template>
  <section class="container pt-20 pb-10 relative z-[2]">
    <!-- Loading skeleton -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="i in 6"
        :key="i"
        class="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse"
      >
        <div class="h-52 bg-gray-200"></div>
        <div class="p-5 space-y-3">
          <div class="h-3 bg-gray-200 rounded w-1/3"></div>
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          <div class="h-3 bg-gray-200 rounded w-full"></div>
          <div class="h-3 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    </div>

    <!-- 文章列表 -->
    <div v-else-if="posts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <SinglePostCard
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="flex flex-col items-center justify-center py-24 text-center">
      <FileText :size="64" class="text-gray-300 mb-4" />
      <p class="text-lg font-semibold text-gray-400">目前還沒有任何文章</p>
      <p class="text-sm text-gray-400 mt-1">請稍後再來查看，我們正在努力撰寫中！</p>
    </div>
  </section>
</template>

<script setup>
import { FileText } from 'lucide-vue-next';
import SinglePostCard from './SinglePostCard.vue';

defineProps({
  posts: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
});
</script>
