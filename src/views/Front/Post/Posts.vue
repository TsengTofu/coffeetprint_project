<template>
  <div class="bg-[#ece9e4] max-xs:bg-bg-surface">
    <!-- Banner -->
    <div
      class="h-[320px] bg-[url('@/assets/images/about_us_bg.jpg')] bg-cover bg-center flex items-center justify-center relative before:content-[''] before:absolute before:inset-0 before:bg-[rgba(76,68,58,0.55)] after:content-[''] after:bg-[url('@/assets/images/wave.svg')] after:bg-cover after:bg-no-repeat after:bg-top after:block after:w-full after:h-[120px] after:absolute after:bottom-[-70px] after:z-[1] max-xs:after:bg-[url('@/assets/images/wave_s.svg')] max-xs:after:h-[110px]"
    >
      <div class="text-white text-center relative z-[1]">
        <p class="text-4xl font-bold mb-2">咖啡廳誌</p>
        <span class="text-base font-medium opacity-80">探索咖啡文化，品味生活每一刻</span>
      </div>
    </div>

    <!-- 文章列表 -->
    <PostListComponent :posts="post_list" :loading="isLoading" />

    <!-- 分頁 -->
    <div v-if="pagination.total_pages > 1" class="container pb-10">
      <PaginationComponent
        :pagination_object="pagination"
        @emit-change-page="getAllPostList"
      />
    </div>
  </div>
</template>

<script>
import { toast } from 'vue-sonner';
import PostListComponent from '@/components/Front/Post/PostList.vue';
import PaginationComponent from '@/components/Core/Modal/Pagination.vue';

export default {
  name: 'Posts',
  components: { PostListComponent, PaginationComponent },
  data() {
    return {
      post_list: [],
      pagination: {},
      isLoading: false,
    };
  },
  methods: {
    getAllPostList(page = 1) {
      this.isLoading = true;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/articles?page=${page}`;
      this.axios.get(requestUrl)
        .then((response) => {
          const { success } = response.data;
          if (success) {
            const { articles, pagination } = response.data;
            this.post_list = articles;
            this.pagination = pagination;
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
    this.getAllPostList();
  },
};
</script>
