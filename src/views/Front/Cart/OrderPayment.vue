<template>
  <div class="pb-[50px] bg-bg-surface">
    <TopBannerComponent
      main_title="美食已在托盤上"
      vice_title="手刀結帳，找朋友聚餐啦！"
    />
    <div class="relative z-[5] pt-8 container">
      <CheckoutStepComponent
        step="order_payment"
      />
      <OrderPaymentComponent mode="pending" />
    </div>
  </div>
</template>

<script>
import TopBannerComponent from '../../../components/Core/Layout/TopBanner.vue';
import CheckoutStepComponent from '../../../components/Front/Cart/CheckoutStep.vue';
import OrderPaymentComponent from '../../../components/Front/Cart/Payment/OrderPayment.vue';

export default {
  name: 'OrderPayment',
  props: {},
  components: {
    TopBannerComponent,
    CheckoutStepComponent,
    OrderPaymentComponent,
  },
  data() {
    return {
    };
  },
  methods: {},
  mounted() {
  },
};
</script>
