<template>
  <div>
    <div class="container mx-auto mt-4">
      <div class="flex flex-wrap gap-4">
        <template v-for="(review, key) in reviews_data" :key="'review_' + key">
          <SingleReviewComponent
            :single_review="review"
          />
        </template>
      </div>
    </div>
    <span>評論資料擷取時間 2021-07-17 ~ 2021-07-18｜DataCredit - GoogleMapPlaceAPI</span>
  </div>
</template>
<script>
import SingleReviewComponent from './SingleReview.vue';

export default {
  name: 'ReviewListComponent',
  props: {
    reviews_data: Array,
  },
  components: {
    SingleReviewComponent,
  },
  data() {
    return {};
  },
  methods: {},
};
</script>
