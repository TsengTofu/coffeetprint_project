<template>
  <nav aria-label="breadcrumb">
    <ol class="flex flex-wrap items-center list-none py-2 px-0 m-0">
      <!-- 這邊要透過資料編輯出來 -->
      <li>
        <a href="#/products" class="text-black">全部店家</a>
      </li>
      <li class="before:content-['/'] before:text-gray-400 before:mx-1">
        <!--  TODO  這邊等於需要處理點擊之後要回到產品的分類頁，可以透過參數取得 -->
        <a href="#" class="text-black">{{ detail_data.category }}</a>
      </li>
      <!-- 目前的產品名稱 -->
      <li
        class="text-gray-400 before:content-['/'] before:text-gray-400 before:mx-1"
        aria-current="page"
      >
        {{ detail_data.title }}
      </li>
    </ol>
  </nav>
</template>

<script>
export default {
  name: 'BreadCrumbComponent',
  props: {
    // 傳這麼一大包資料好嗎？
    detail_data: Object,
  },
  components: {},
  data() {
    return {
      //
    };
  },
  methods: {},
  mounted() {},
};
</script>
