<template>
  <div class="bg-bg-surface">
    <TopBannerComponent
      main_title="美食已在托盤上"
      vice_title="手刀結帳，找朋友聚餐啦！"
    />
    <div class="relative z-[5] pt-8">
      <CheckoutStepComponent
        step="order_info"
      />
      <div class="container mx-auto flex gap-6 mb-4 mt-4">
        <div class="flex-1 min-w-0">
          <CustomerOrderFormComponent />
        </div>
        <div
          class="hidden lg:block w-64 shrink-0 rounded-xl bg-[url('@/assets/images/form.jpg')] bg-cover [background-position:0_80%]"
        ></div>
      </div>
    </div>
  </div>
</template>
<script>
import TopBannerComponent from '../../../components/Core/Layout/TopBanner.vue';
import CheckoutStepComponent from '../../../components/Front/Cart/CheckoutStep.vue';
import CustomerOrderFormComponent from '../../../components/Front/Cart/Data/CustomerOrderForm.vue';

export default {
  name: '',
  props: {},
  components: {
    TopBannerComponent,
    CheckoutStepComponent,
    CustomerOrderFormComponent,
  },
};
</script>
