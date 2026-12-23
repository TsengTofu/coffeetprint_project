<template>
  <div class="text-base">
    <FAQItemComponent
      v-for="(faq, key) in FAQ_list_data"
      :key="'faq_' + key"
      :faq_data="faq"
      :order="key"
    />
  </div>
</template>
<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import FAQItemComponent from './FAQItem.vue';

const { tm } = useI18n();
const FAQ_list_data = computed(() => tm('faq.items'));
</script>
