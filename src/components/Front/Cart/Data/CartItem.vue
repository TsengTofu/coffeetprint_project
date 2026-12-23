<template>
  <th scope="row">{{ order }}</th>
  <td class="common_row_align align-middle">
    <div class="image">
      <img
        :src="cart_item.product.imageUrl"
        alt="購物車單一品項的圖片"
        class="max-w-[120px] w-full h-auto"
      >
    </div>
    <div>
      <p>
        <span>{{ cart_item.product.category }}</span>
        {{ cart_item.product.title }}
      </p>
      <Button size="sm" @click="showCafeDetail(cart_item.product.id)">詳細內容</Button>
    </div>
  </td>
  <td class="align-middle">NT$ {{ cart_item.product.price }}</td>
  <td class="align-middle">
    <div class="flex items-center">
      <Button variant="outline" size="icon-sm" @click="modifyNum('minus', cart_item.id)">
        <Minus :size="16" />
      </Button>
      <Input type="text" :value="item_qty" class="w-14 text-center" readonly aria-label="數量" />
      <Button variant="outline" size="icon-sm" @click="modifyNum('add', cart_item.id)">
        <Plus :size="16" />
      </Button>
    </div>
  </td>
  <td class="align-middle">NT$ {{ (item_qty * cart_item.product.price).toLocaleString() }}</td>
  <td class="align-middle">
    <Button variant="ghost" size="icon" class="hover:text-brand" @click="deleteCurrentCartItem(cart_item.id)">
      <Trash2 :size="16" />
    </Button>
  </td>
</template>

<script>
import { Minus, Plus, Trash2 } from 'lucide-vue-next';
import { emitter } from '@/emitter';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default {
  name: 'CartItemComponent',
  props: {
    cart_item: Object,
    order: Number,
  },
  //  TODO  但這行我不理解原因
  emits: ['getData'],
  components: {
    Minus, Plus, Trash2,
    Button,
    Input,
  },
  data() {
    return {
      item_qty: '',
    };
  },
  methods: {
    // 刪除購物車其中一個
    deleteCurrentCartItem(cartItemId) {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart/${cartItemId}`;
      this.axios.delete(requestUrl).then((response) => {
        const { success } = response.data;
        if (success) {
          this.$swal('已成功刪除！');
          this.$emit('getData');
        }
      }).catch(() => {
        // error
        this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      });
    },
    modifyNum(operation, cartItemId) {
      //  TODO  這邊是不是也要改成 switch？
      if (operation === 'add') {
        this.item_qty += 1;
      } else {
        this.item_qty -= 1;
        if (this.item_qty === 0) {
          //  TODO  先跳出 confirm 的視窗，然後再刪除，退出的話就不處理
          // 用 confirmModal 去改
          this.deleteCurrentCartItem(cartItemId);
        }
      }
      this.updateCartItemNum(cartItemId);
    },
    updateCartItemNum(cartItemId) {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart/${cartItemId}`;
      const data = { product_id: cartItemId, qty: this.item_qty };
      this.axios
        .put(requestUrl, { data })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('更新成功');
            this.cart_list = response.data.data.carts;
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          // error
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    // 點擊要秀出餐廳的詳細資訊
    showCafeDetail(productId) {
      emitter.emit('showCurrentCafe', productId);
    },
  },
  mounted() {
    // 先把初始值帶到畫面上
    this.item_qty = this.cart_item.qty;
  },
  watch: {
    cart_item() {
      this.item_qty = this.cart_item.qty;
    },
  },
};
</script>
