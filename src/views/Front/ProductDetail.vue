<template>
  <div class="container pt-[72px]">
    <!--  FIXME  這邊先把隨機產品隱藏起來 -->
    <!--  TODO  分類跟名稱，點擊應該要可以回去 -->
    <div v-if="loading" class="animate-pulse space-y-4 py-6">
      <div class="h-6 bg-brand-light rounded w-1/3"></div>
      <div class="h-72 bg-brand-light rounded-2xl w-full"></div>
      <div class="h-4 bg-brand-light rounded w-2/3"></div>
      <div class="h-4 bg-brand-light rounded w-1/2"></div>
    </div>
    <ErrorStateComponent
      v-else-if="error"
      action-label="重新載入"
      @action="getCurrentCafeData($route.params.id)"
    />
    <template v-else>
      <BreadCrumbComponent :detail_data="productDetail" />
      <CafeInfoComponent :detail_data="productDetail" />
      <CafeContentComponent :detail_data="place_json" />
      <!-- 傳入當下的產品 id -->
      <!-- 助教說是這邊的問題，改變傳入的方式？ -->
      <RandomCafeListComponent :category="category" />
    </template>
  </div>
</template>
<script>
import BreadCrumbComponent from "../../components/Core/BreadCrumb/BreadCrumb.vue";
import CafeInfoComponent from "../../components/Front/CafeDetail/CafeInfo.vue";
import CafeContentComponent from "../../components/Front/CafeDetail/CafeContent.vue";
import RandomCafeListComponent from "../../components/Front/RandomCafe/RandomCafeList.vue";
import ErrorStateComponent from "../../components/Core/ErrorState.vue";

export default {
  name: "ProductDetail",
  props: {},
  components: {
    BreadCrumbComponent,
    CafeInfoComponent,
    CafeContentComponent,
    RandomCafeListComponent,
    ErrorStateComponent,
  },
  data() {
    return {
      productDetail: {},
      category: "",
      place_json: {},
      loading: false,
      error: false,
    };
  },
  methods: {
    // 取得現在的產品詳細內容
    getCurrentCafeData(productID) {
      this.loading = true;
      this.error = false;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/product/${productID}`;
      this.axios
        .get(requestUrl)
        .then((response) => {
          const { success } = response.data;
          if (success) {
            const { product } = response.data;
            this.productDetail = product;
            this.category = this.productDetail.category;
            const test = JSON.parse(product.place_json);
            this.place_json = { ...product, ...test.result };
          } else {
            this.error = true;
          }
        })
        .catch(() => {
          this.error = true;
        })
        .finally(() => {
          this.loading = false;
        });
    },
  },
  mounted() {
    //  TODO  確認一下元件的生命週期
    this.getCurrentCafeData(this.$route.params.id);
  },
};
</script>
