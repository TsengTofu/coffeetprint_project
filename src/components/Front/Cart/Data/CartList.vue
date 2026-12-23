<template>
  <div class="cart_list_wrapper container">
    <template v-if="cart_list.length > 0">
      <div
        v-for="(item, key) in cart_list"
        :key="'cart_' + key"
        class="hidden max-xs:block"
      >
        <ToggleCartItemComponent
          :cart_item="item"
          :order="parseInt(key) + 1"
          @get-data="getCartList"
        />
      </div>
    </template>
    <div class="hidden max-xs:flex flex-col items-center" v-else>
      <p>現在購物車沒有任何東西喔！</p>
      <div class="w-24">
        <img
          src="../../../../assets/images/empty_cart.svg"
          alt="空的購物車圖案"
          class="w-full h-auto"
        >
      </div>
      <Button @click="$router.push('/products')">繼續購物</Button>
    </div>
    <table class="max-xs:hidden mt-4 w-full text-sm border-collapse">
      <thead>
        <tr class="border-b bg-muted/50">
          <th width="60" scope="col">#</th>
          <th width="400" scope="col">品名</th>
          <th width="200" scope="col">單價</th>
          <th width="200" scope="col">數量</th>
          <th width="200" scope="col">金額</th>
          <th width="200" scope="col">刪除</th>
        </tr>
      </thead>
      <tbody>
        <template v-if="cart_list.length > 0">
          <tr
            v-for="(item, key) in cart_list"
            :key="'cart_' + key"
          >
            <CartItemComponent
              :cart_item="item"
              :order="parseInt(key) + 1"
              @get-data="getCartList"
            />
          </tr>
        </template>
        <template v-else>
          <tr>
            <td colspan="8" class="w-full">
              <div class="flex flex-col items-center">
                <p>現在購物車沒有任何東西喔！</p>
                <div class="w-24">
                  <img
                    src="../../../../assets/images/empty_cart.svg"
                    alt="空的購物車圖案"
                    class="w-full h-auto"
                  >
                </div>
                <Button @click="$router.push('/products')">繼續購物</Button>
              </div>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
    <div class="text-justify flex justify-between max-xs:flex-col">
      <div>
        <p>購物車目前有 <span>{{ cart_list.length }}</span> 個品項</p>
        <Button variant="outline" @click="clearAllCartList">清空購物車</Button>
        <Button variant="secondary" class="ml-2" @click="$router.push('/products')">繼續購物</Button>
      </div>
      <OrderSummaryComponent
        :final_total="Math.floor(final_total)"
        :total="Math.floor(total)"
      />
    </div>
  </div>
</template>

<script>
import CartItemComponent from './CartItem.vue';
import ToggleCartItemComponent from '../ToggleCartModal/ToggleCartItem.vue';
import OrderSummaryComponent from './OrderSummary.vue';
import { Button } from '@/components/ui/Button';

export default {
  name: 'CartListComponent',
  props: {
    cart_list: Array,
    getCartList: Function,
    final_total: Number,
    total: Number,
  },
  components: {
    CartItemComponent,
    ToggleCartItemComponent,
    OrderSummaryComponent,
    Button,
  },
  data() {
    return {
    };
  },
  methods: {
    // 清除全部購物車列表
    clearAllCartList() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/carts`;
      this.axios
        .delete(requestUrl)
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('已清空購物車');
            this.getCartList();
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          // error
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
  },
  mounted() {
  },
};
</script>
