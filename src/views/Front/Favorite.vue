<template>
  <div class="pb-[50px] bg-bg-surface">
    <TopBannerComponent main_title="口袋清單" vice_title="今天想喝咖啡還是吃早午餐呢？" />
    <div class="relative z-[5] pt-[80px] pb-8">
      <div class="container mx-auto">
        <template v-if="favoriteStore.products.length > 0">
          <p class="text-sm text-muted-warm mb-4 px-1">
            共收藏 <span class="font-bold text-brand">{{ favoriteStore.products.length }}</span> 間
          </p>
          <FavoriteCardListComponent :final_cafe_list="favoriteStore.products" />
          <div class="flex justify-center mt-10 pt-6 border-t border-border-muted">
            <Button variant="outline" class="hover:border-destructive hover:text-destructive" @click="favoriteStore.clearAll()">
              清除全部收藏
            </Button>
          </div>
        </template>
        <template v-else>
          <div class="flex flex-col items-center justify-center py-24 text-center">
            <img :src="emptyFavoriteImg" alt="" class="w-48 mb-4" />
            <p class="text-lg font-semibold text-gray-500">還沒有收藏的咖啡廳</p>
            <p class="text-sm text-gray-400 mt-1">探索各城市的咖啡廳，把喜歡的加入收藏。</p>
            <Button class="mt-4" @click="router.push('/products')">去逛逛</Button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import emptyFavoriteImg from "@/assets/images/other-illustration/girl-03.svg";
import TopBannerComponent from "../../components/Core/Layout/TopBanner.vue";
import FavoriteCardListComponent from "../../components/Front/Favorite/FavoriteCardList.vue";
import { Button } from "@/components/ui/Button";
import { useFavoriteStore } from "@/stores/favorite";
import { emitter } from "@/emitter";
import Swal from "sweetalert2";

const router = useRouter();
const favoriteStore = useFavoriteStore();

onMounted(() => {
  favoriteStore.fetchProducts();
  emitter.on("updateFavoriteList", (id) => {
    favoriteStore.remove(id);
    Swal.fire("已成功移除此收藏！");
  });
});

onUnmounted(() => {
  emitter.off("updateFavoriteList");
});
</script>
