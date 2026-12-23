<template>
  <div class="container py-12 max-w-3xl">
    <!-- 返回按鈕 -->
    <button
      type="button"
      class="flex items-center gap-1 text-sm text-brand hover:text-brand-dark font-medium mb-8 transition-colors cursor-pointer"
      @click="$router.push('/posts')"
    >
      <ArrowLeft :size="16" />
      返回文章列表
    </button>

    <!-- 文章 Meta -->
    <div class="mb-6">
      <span
        v-if="article.tag"
        class="inline-block bg-brand text-white text-xs font-medium px-3 py-1 rounded-full mb-4"
      >
        {{ article.tag }}
      </span>
      <h1 class="text-3xl font-extrabold text-brand-dark leading-tight mb-3">
        {{ article.title }}
      </h1>
      <p class="flex items-center gap-3 text-sm text-muted-foreground">
        <span class="flex items-center gap-1">
          <CalendarDays :size="14" />
          {{ formattedDate }}
        </span>
        <span v-if="article.author" class="flex items-center gap-1">
          <User :size="14" />
          {{ article.author }}
        </span>
      </p>
    </div>

    <!-- 封面圖 -->
    <div v-if="article.imageUrl" class="rounded-2xl overflow-hidden mb-10 max-h-[420px]">
      <img
        :src="article.imageUrl"
        :alt="article.title"
        class="w-full h-full object-cover"
        @error="imageError = true"
      />
    </div>

    <!-- 文章內容 -->
    <div
      class="post-content prose max-w-none text-brand-dark leading-loose"
      v-html="article.content"
    ></div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { ArrowLeft, CalendarDays, User } from 'lucide-vue-next';
import dayjs from 'dayjs';

const props = defineProps({
  article: { type: Object, required: true },
});

const imageError = ref(false);

const formattedDate = computed(() => {
  if (!props.article.create_at) return '';
  return dayjs.unix(props.article.create_at).format('YYYY 年 MM 月 DD 日');
});
</script>

<style scoped>
/* CKEditor 輸出的 HTML 樣式 */
.post-content :deep(h2) {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 2rem 0 1rem;
  color: #4c443a;
}
.post-content :deep(h3) {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 1.5rem 0 0.75rem;
  color: #4c443a;
}
.post-content :deep(p) {
  margin-bottom: 1.25rem;
  line-height: 1.9;
}
.post-content :deep(img) {
  border-radius: 1rem;
  max-width: 100%;
  margin: 1.5rem auto;
  display: block;
}
.post-content :deep(ul),
.post-content :deep(ol) {
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}
.post-content :deep(li) {
  margin-bottom: 0.5rem;
  line-height: 1.8;
}
.post-content :deep(blockquote) {
  border-left: 4px solid #88664D;
  padding: 0.75rem 1.25rem;
  margin: 1.5rem 0;
  background: #F0EBE6;
  border-radius: 0 0.5rem 0.5rem 0;
  color: #4c443a;
  font-style: italic;
}
.post-content :deep(a) {
  color: #88664D;
  text-decoration: underline;
}
</style>
