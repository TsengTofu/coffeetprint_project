<template>
  <div class="bg-surface-subtle p-8">
    <p v-if="!all_menu_data.length" class="text-muted-foreground flex items-center gap-2">
      <Utensils :size="18" />尚未提供菜單資訊
    </p>
    <template v-else>
    <ul class="flex flex-wrap gap-2 list-none p-0 mb-4">
      <li
        v-for="(item, key) in category_list" :key="'category' + key"
      >
        <Button
          size="sm"
          :variant="current_category === item ? 'default' : 'outline'"
          @click="getCurrentMenuCategory(item)"
        >
          {{ item !== 'all' ? item : '全部品項' }}
        </Button>
      </li>
    </ul>
    <ul class="list-unstyled">
      <!-- 這邊開始是菜單的項目 -->
      <template
        v-for="(item, key) in all_menu_data"
        :key="'menu_' + key"
      >
        <li
          class="flex flex-col"
          v-if="current_category === item.food_category"
        >
          <div
            class="flex justify-between relative before:content-[''] before:border before:border-dashed before:border-[rgba(120,128,120,0.3)] before:block before:w-full before:h-px before:absolute before:top-1/2"
          >
            <p class="m-0">
              <b v-if="item.is_recommend">店長推薦</b>
              {{ item.food_name }}
            </p>
            <p class="m-0">NT$ {{ item.price.toLocaleString() }}</p>
          </div>
          <span class="text-left">{{ item.note_description }}</span>
        </li>
        <!-- 全部 -->
        <li
          class="flex flex-col"
          v-if="current_category === 'all'"
        >
          <div
            class="flex justify-between relative before:content-[''] before:border before:border-dashed before:border-[rgba(120,128,120,0.3)] before:block before:w-full before:h-px before:absolute before:top-1/2"
          >
            <p class="m-0">
              <b v-if="item.is_recommend">店長推薦</b>
              {{ item.food_name }}
            </p>
            <p class="m-0">NT$ {{ item.price.toLocaleString() }}</p>
          </div>
          <span class="text-left">{{ item.note_description }}</span>
        </li>
      </template>
    </ul>
    </template>
  </div>
</template>
<script>
import { Utensils } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';

export default {
  name: 'MenuContentComponent',
  components: { Button, Utensils },
  props: {
    menu_data: String,
  },
  data() {
    return {
      all_menu_data: [],
      current_category: 'all',
      category_list: [],
    };
  },
  methods: {
    // 預設顯示全部的菜單
    getAllMenuCategoryList() {
      this.all_menu_data.forEach((menuItem) => {
        if (this.category_list.indexOf(menuItem.food_category) === -1) {
          this.category_list.push(menuItem.food_category);
        }
      });
      this.category_list.unshift('all');
    },
    // 點擊按鈕之後
    getCurrentMenuCategory(categoryName) {
      this.current_category = categoryName;
      // categoryName
      // this.all_menu_data
    },
  },
  mounted() {
    try {
      this.all_menu_data = JSON.parse(this.menu_data);
    } catch {
      this.all_menu_data = [];
    }
    this.getAllMenuCategoryList();
  },
};
</script>