<template>
  <div class="pt-[72px]">
    <!-- Loading -->
    <div v-if="isLoading" class="container py-12 max-w-3xl">
      <div class="animate-pulse space-y-4">
        <div class="h-4 bg-gray-200 rounded w-24 mb-8"></div>
        <div class="h-8 bg-gray-200 rounded w-3/4"></div>
        <div class="h-4 bg-gray-200 rounded w-1/3"></div>
        <div class="h-72 bg-gray-200 rounded-2xl mt-6"></div>
        <div class="space-y-3 mt-8">
          <div class="h-4 bg-gray-200 rounded"></div>
          <div class="h-4 bg-gray-200 rounded w-5/6"></div>
          <div class="h-4 bg-gray-200 rounded w-4/5"></div>
        </div>
      </div>
    </div>

    <!-- 文章內容 -->
    <SinglePostDetailComponent
      v-else-if="article.id"
      :article="article"
    />

    <!-- 找不到文章 -->
    <div v-else class="container py-24 text-center">
      <SearchX :size="64" class="text-gray-300 mb-4 block" />
      <p class="text-lg font-semibold text-gray-400">找不到這篇文章</p>
      <button
        type="button"
        class="mt-6 text-sm text-brand underline hover:text-brand-dark"
        @click="$router.push('/posts')"
      >
        返回文章列表
      </button>
    </div>
  </div>
</template>

<script>
import { toast } from 'vue-sonner';
import { SearchX } from 'lucide-vue-next';
import SinglePostDetailComponent from '@/components/Front/Post/Detail/SinglePostDetail.vue';

export default {
  name: 'PostDetail',
  components: { SearchX, SinglePostDetailComponent },
  data() {
    return {
      article: {},
      isLoading: false,
    };
  },
  methods: {
    getArticle() {
      const { id } = this.$route.params;
      this.isLoading = true;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/article/${id}`;
      this.axios.get(requestUrl)
        .then((response) => {
          const { success, article } = response.data;
          if (success) {
            this.article = article;
          }
        })
        .catch(() => {
          toast.error('文章載入失敗，請稍後再試。');
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
  },
  mounted() {
    this.getArticle();
  },
};
</script>
