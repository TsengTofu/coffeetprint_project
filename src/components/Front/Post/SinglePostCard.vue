<template>
  <article
    class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer flex flex-col"
    @click="$router.push(`/post/detail/${post.id}`)"
  >
    <!-- 封面圖 -->
    <div class="relative h-52 overflow-hidden flex-shrink-0">
      <div
        class="w-full h-full bg-cover bg-center scale-100 group-hover:scale-110 transition-transform duration-500"
        :style="{ backgroundImage: `url(${post.imageUrl})` }"
      ></div>
      <!-- 無圖備用 -->
      <div
        v-if="!post.imageUrl"
        class="absolute inset-0 bg-brand-light flex items-center justify-center"
      >
        <FileText :size="48" class="text-brand/40" />
      </div>
      <!-- 分類 badge -->
      <span
        v-if="post.tag"
        class="absolute top-3 left-3 bg-brand text-white text-xs font-medium px-2.5 py-1 rounded-full"
      >
        {{ post.tag }}
      </span>
    </div>

    <!-- 內容區 -->
    <div class="flex flex-col flex-1 p-5">
      <p class="text-xs text-muted-foreground flex items-center gap-1 mb-2">
        <CalendarDays :size="14" />
        {{ formattedDate }}
        <span v-if="post.author" class="ml-2 flex items-center gap-1">
          <User :size="14" />{{ post.author }}
        </span>
      </p>

      <h3 class="text-base font-bold text-brand-dark leading-snug mb-2 line-clamp-2">
        {{ plainTitle(post.title) }}
      </h3>

      <p
        class="text-sm text-gray-500 line-clamp-3 flex-1 leading-relaxed"
        v-html="stripHtml(post.description)"
      ></p>

      <div class="mt-4 pt-3 border-t border-gray-100 flex justify-end">
        <span class="text-xs font-semibold text-brand flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
          閱讀全文
          <ArrowRight :size="14" />
        </span>
      </div>
    </div>
  </article>
</template>

<script setup>
import { plainTitle } from '@/lib/utils';
import { computed } from 'vue';
import dayjs from 'dayjs';
import { FileText, CalendarDays, User, ArrowRight } from 'lucide-vue-next';

const props = defineProps({
  post: { type: Object, required: true },
});

const formattedDate = computed(() => {
  if (!props.post.create_at) return '';
  return dayjs.unix(props.post.create_at).format('YYYY.MM.DD');
});

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}
</script>
