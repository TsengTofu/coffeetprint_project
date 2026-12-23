<template>
  <div>
    <ul class="list-none p-0">
      <li class="common_row_space_between">
        <p class="font-bold">商品總計</p>
        <p class="font-bold">NT$ <span>{{ total.toLocaleString() }}</span></p>
      </li>
      <li class="common_row_space_between">
        <p class="mr-2 font-bold">折扣代碼</p>
        <UseCouponComponent />
      </li>
      <li class="common_row_space_between">
        <p class="font-bold">總金額</p>
        <p class="font-bold">NT$ <span>{{ final_total.toLocaleString() }}</span></p>
      </li>
    </ul>
  </div>
</template>

<script>
import UseCouponComponent from '../UseCoupon.vue';

export default {
  name: 'OrderSummaryComponent',
  props: {
    final_total: Number,
    total: Number,
  },
  components: {
    UseCouponComponent,
  },
  data() {
    return {};
  },
};
</script>
