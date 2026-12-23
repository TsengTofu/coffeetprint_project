<template>
  <div class="admin-card w-full max-w-5xl">
    <div class="flex items-center justify-between py-6 pb-4">
      <div class="flex items-center gap-1">
        <p class="text-brand-dark text-2xl font-extrabold m-0">產品清單</p>
        <List class="text-brand-dark" :size="24" />
      </div>
      <Button
        class="gap-1 rounded-full"
        @click="setStatus('post', {})"
      >
        <Plus :size="14" /> 新增產品
      </Button>
    </div>
    <!-- 搜尋與篩選 -->
    <div class="flex items-center gap-6 pb-2">
      <p class="text-sm m-0">
        此頁有 <span class="font-bold">{{ productData.length }}</span> 項產品
      </p>
      <div class="flex items-center gap-2">
        <label for="category_filter" class="text-sm font-bold">分類篩選：</label>
        <select
          name="category_filter"
          id="category_filter"
          v-model="selectedCategory"
          class="border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none"
        >
          <option v-for="(item, key) in category_list" :key="'item' + key" :value="item">
            {{ item }}
          </option>
        </select>
      </div>
      <div class="flex items-center bg-white border border-gray-200 rounded-full overflow-hidden pr-1.5">
        <Input
          type="text"
          placeholder="請輸入關鍵字"
          v-model="searchKeyword"
          class="border-none rounded-full focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <button type="button" class="bg-gray-200 rounded-full w-7 h-7 flex items-center justify-center">
          <Search :size="14" />
        </button>
      </div>
    </div>
    <div class="overflow-x-auto">
    <Table class="mt-2">
      <TableHeader>
        <TableRow>
          <TableHead>分類</TableHead>
          <TableHead>地區</TableHead>
          <TableHead>產品名稱</TableHead>
          <TableHead>原價</TableHead>
          <TableHead>售價</TableHead>
          <TableHead>啟用</TableHead>
          <TableHead>編輯</TableHead>
          <TableHead>刪除</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <template v-if="isLoading">
          <TableRow v-for="i in 5" :key="'sk_' + i">
            <TableCell v-for="j in 8" :key="j">
              <div class="h-4 bg-gray-100 rounded animate-pulse" />
            </TableCell>
          </TableRow>
        </template>
        <template v-else-if="productData.length === 0">
          <TableRow>
            <TableCell colspan="8" class="text-center text-muted-foreground py-10 text-sm">
              目前沒有產品資料
            </TableCell>
          </TableRow>
        </template>
        <template v-else-if="filteredProductData.length === 0">
          <TableRow>
            <TableCell colspan="8" class="text-center text-muted-foreground py-10 text-sm">
              目前沒有符合條件的產品
            </TableCell>
          </TableRow>
        </template>
        <template v-else>
          <TableRow v-for="(item, key) in filteredProductData" :key="key">
            <TableCell>{{ item.category }}</TableCell>
            <TableCell>{{ item.area }}</TableCell>
            <TableCell>{{ item.title }}</TableCell>
            <TableCell><span class="text-xs">NT$</span> {{ item.origin_price.toLocaleString() }}</TableCell>
            <TableCell><span class="text-xs">NT$</span> {{ item.price.toLocaleString() }}</TableCell>
            <TableCell>
              <Switch :model-value="!!item.is_enabled" @update:model-value="toggleProductStatus(item, $event)" />
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                class="cursor-pointer"
                @click="setStatus('put', item)"
              >
                <Pencil :size="16" />
              </Button>
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                class="cursor-pointer"
                @click="targetItem = item; showConfirmModal = true"
              >
                <Trash2 :size="16" />
              </Button>
            </TableCell>
          </TableRow>
        </template>
      </TableBody>
    </Table>
    </div>
    <ProductCardComponent
      ref="modal"
      v-model:open="showProductModal"
      :status="status"
      @emit-data="getData(current_page)"
    />
    <ConfirmModalComponent
      v-model:open="showConfirmModal"
      @emit-delete="deleteCurrentProduct(targetId)"
    >
      <template v-slot:delete_item>
        產品：{{ targetItem.title }}
      </template>
      <template v-slot:delete_content>
        <div class="text-sm space-y-1">
          <p>標題名稱：{{ targetItem.title }}</p>
          <p>分類：{{ targetItem.category }}</p>
          <p>原價：{{ targetItem.origin_price }}</p>
          <p>售價：{{ targetItem.price }}</p>
          <p>數量：{{ targetItem.num }}</p>
        </div>
      </template>
    </ConfirmModalComponent>
    <PaginationComponent
      :pagination_object="pagination"
      @emit-change-page="getData"
    />
  </div>
</template>

<script>
import { List, Plus, Search, Pencil, Trash2 } from 'lucide-vue-next';
import ProductCardComponent from './ProductCard.vue';
import ConfirmModalComponent from '../../Core/Modal/ConfirmModal.vue';
import PaginationComponent from '../../Core/Modal/Pagination.vue';
import { getAllProducts } from '@/services/api';
import {
  fetchAdminProducts,
  removeAdminProduct,
  updateAdminProduct,
} from '@/services/productService';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from '@/components/ui/Table';

export default {
  name: 'ProductListComponent',
  components: {
    List, Plus, Search, Pencil, Trash2,
    ProductCardComponent,
    ConfirmModalComponent,
    PaginationComponent,
    Button,
    Input,
    Switch,
    Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  },
  props: {
    token: String,
  },
  data() {
    return {
      isLoading: true,
      productData: [],
      productString: '',
      action: '',
      targetId: '',
      targetItem: {},
      status: '',
      pagination: {
        total_pages: 0, current_page: 1, has_pre: false, has_next: false,
      },
      current_page: 1,
      category_list: ['全部'],
      selectedCategory: '全部',
      searchKeyword: '',
      filterCafeData: [],
      showProductModal: false,
      showConfirmModal: false,
    };
  },
  computed: {
    filteredProductData() {
      let data = this.productData;
      if (this.selectedCategory !== '全部') {
        data = data.filter((item) => item.category === this.selectedCategory);
      }
      if (this.searchKeyword.trim()) {
        const keyword = this.searchKeyword.trim().toLowerCase();
        data = data.filter((item) => (item.title || '').toLowerCase().includes(keyword)
          || (item.category || '').toLowerCase().includes(keyword)
          || (item.area || '').toLowerCase().includes(keyword));
      }
      return data;
    },
  },
  methods: {
    setStatus(axiosMethod, data) {
      this.status = axiosMethod;
      this.$refs.modal.tempProduct = JSON.parse(JSON.stringify(data));
      this.showProductModal = true;
    },
    getAllCafeData() {
      getAllProducts()
        .then((response) => {
          const { success, products } = response.data;
          if (success) {
            products.forEach((cafe) => {
              if (this.category_list.indexOf(cafe.category) === -1) {
                this.category_list.push(cafe.category);
              }
            });
          }
        }).catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    async toggleProductStatus(item, value) {
      const updated = { ...item, is_enabled: value };
      try {
        const res = await updateAdminProduct(item.id, updated);
        if (res.success) {
          const index = this.productData.findIndex((p) => p.id === item.id);
          if (index !== -1) this.productData[index].is_enabled = value;
        } else {
          this.$swal({ title: '更新失敗', icon: 'error' });
        }
      } catch {
        this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      }
    },
    async getData(queryPage = 1) {
      this.isLoading = true;
      try {
        const data = await fetchAdminProducts(queryPage);
        if (data.success) {
          this.productData = data.products;
          this.pagination = data.pagination;
          this.current_page = data.pagination.current_page;
        } else {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        }
      } catch {
        this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      } finally {
        this.isLoading = false;
      }
    },
    async deleteCurrentProduct() {
      this.targetId = this.targetItem.id;
      try {
        const data = await removeAdminProduct(this.targetId);
        if (data.success) {
          this.$swal('有正常刪除啦');
          // API 成功後才更新畫面，避免競態條件
          const newIndex = this.productData.findIndex((item) => item.id === this.targetId);
          if (newIndex !== -1) this.productData.splice(newIndex, 1);
        } else {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        }
      } catch {
        this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      }
    },
  },
  mounted() {
    this.getAllCafeData();
    this.getData();
  },
};
</script>
