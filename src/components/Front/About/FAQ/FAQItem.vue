<template>
  <div class="border-t">
    <div
      class="flex justify-between items-center py-4 cursor-pointer select-none"
      @click="toggleQuestion"
    >
      <h6 class="m-0 text-justify">Q{{ order + 1 }}. {{ faq_data.question }}</h6>
      <ChevronDown
        class="flex-shrink-0 transition-transform duration-500"
        :class="isOpen ? 'rotate-180' : 'rotate-0'"
        :size="20"
      />
    </div>
    <div v-show="isOpen" class="pb-5 text-justify">
      {{ faq_data.answer }}
    </div>
  </div>
</template>

<script>
import { ChevronDown } from 'lucide-vue-next';

export default {
  name: 'FAQItemComponent',
  components: { ChevronDown },
  props: {
    faq_data: Object,
    order: Number,
  },
  data() {
    return {
      isOpen: false,
    };
  },
  methods: {
    toggleQuestion() {
      this.isOpen = !this.isOpen;
    },
  },
};
</script>
