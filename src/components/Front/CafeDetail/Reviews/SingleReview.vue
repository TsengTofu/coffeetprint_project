<template>
  <div class="w-full md:w-72 mb-4 shrink-0">
    <div class="rounded-2xl border border-border-warm bg-surface-subtle p-4">
      <a
        class="author_block common_row_align"
        :href="single_review.author_url"
        target="_blank"
      >
        <div
          class="block w-[30px] h-[30px] rounded-full bg-center bg-cover"
          :style="{ backgroundImage: 'url(' + single_review.profile_photo_url + ')' }"
        >
        </div>
        <span>{{ single_review.author_name }}</span>
      </a>
      <div class="text-justify">
        <p class="flex stars">
          <Star
            v-for="(n, index) in parseInt(single_review.rating)"
            :key="'star_' + index"
            :size="16" fill="currentColor" class="text-yellow-400"
          />
          <Star
            v-for="(n, index) in parseInt(5 - parseInt(single_review.rating))"
            :key="'empty_' + index"
            :size="16" class="text-yellow-400"
          />
        </p>
        <p class="whitespace-pre-line">{{ single_review.text }}</p>
        <small class="text-muted-warm">評論發表時間：{{ $dayjs.unix(single_review.time).format('YYYY-MM-DD') }}</small>
      </div>
    </div>
  </div>
</template>

<script>
import { Star } from 'lucide-vue-next';

export default {
  name: 'SingleReviewComponent',
  components: { Star },
  props: {
    single_review: Object,
  },
  data() {
    return {};
  },
  methods: {},
  mounted() {},
};
</script>
