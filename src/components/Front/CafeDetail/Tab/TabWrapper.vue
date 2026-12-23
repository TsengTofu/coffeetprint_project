<template>
  <Tabs default-value="cafe_basic_info">
    <TabsList>
      <TabsTrigger
        v-for="tab in tab_config_list"
        :key="tab.tab_name"
        :value="tab.tab_name"
      >
        {{ tab.tab_chinese_name }}
      </TabsTrigger>
    </TabsList>
    <TabsContent value="cafe_basic_info">
      <BasicInfoComponent
        :basic_info="basic_info"
        :detail_data="detail_data"
      />
    </TabsContent>
    <TabsContent value="cafe_menu">
      <MenuContentComponent
        :menu_data="detail_data.product_menu"
      />
    </TabsContent>
    <TabsContent value="cafe_reviews">
      <ReviewListComponent
        :reviews_data="reviews"
      />
    </TabsContent>
  </Tabs>
</template>

<script>
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import BasicInfoComponent from '../BasicInfo.vue';
import MenuContentComponent from '../MenuContent.vue';
import ReviewListComponent from '../Reviews/ReviewList.vue';

export default {
  name: 'TabWrapperComponent',
  props: {
    reviews: Array,
    basic_info: Object,
    detail_data: Object,
  },
  components: {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
    BasicInfoComponent,
    MenuContentComponent,
    ReviewListComponent,
  },
  data() {
    return {
      tab_config_list: [
        { tab_name: 'cafe_basic_info', tab_chinese_name: '餐廳資訊' },
        { tab_name: 'cafe_menu', tab_chinese_name: '餐廳菜單' },
        { tab_name: 'cafe_reviews', tab_chinese_name: '網友評論' },
      ],
    };
  },
};
</script>
