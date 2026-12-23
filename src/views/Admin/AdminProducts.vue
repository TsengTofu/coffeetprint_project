<template>
  <div class="space-y-6">
    <ProductListComponent />
  </div>
</template>
<script>
// 產品列表
import ProductListComponent from '../../components/Admin/Product/ProductList.vue';

export default {
  name: 'AdminProducts',
  props: {},
  components: {
    ProductListComponent,
  },

};
</script>


