<template>
  <div>
    <CouponListComponent
      :coupon_list="coupon_list"
      :pagination="pagination"
      :getCouponList="getCouponList"
      :is-loading="isLoading"
      @emit-get-coupons="getCouponList"
    />
  </div>
</template>
<script>
import { toast } from 'vue-sonner';
import CouponListComponent from '../../components/Admin/Coupon/CouponList.vue';

export default {
  name: 'AdminCoupons',
  props: {},
  components: {
    CouponListComponent,
  },
  data() {
    return {
      isLoading: true,
      coupon_list: [],
      pagination: {},
    };
  },
  methods: {
    getCouponList() {
      this.isLoading = true;
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/coupons?page=1`;
      this.axios.get(requestUrl).then((response) => {
        const { success } = response.data;
        if (success) {
          const { coupons, pagination } = response.data;
          this.coupon_list = coupons;
          this.pagination = pagination;
        }
      }).catch(() => {
        toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
      }).finally(() => {
        this.isLoading = false;
      });
    },
  },
  mounted() {
    this.getCouponList();
  },
};
</script>
