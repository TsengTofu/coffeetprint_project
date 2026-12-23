<template>
  <img
    v-if="!hasError"
    :src="src"
    :alt="alt"
    v-bind="$attrs"
    @error="hasError = true"
  />
  <div
    v-else
    v-bind="$attrs"
    class="fallback-image flex flex-col items-center justify-center bg-gray-100 text-gray-400 rounded"
  >
    <ImageOff :size="32" />
    <span class="fallback-image__text">圖片無法顯示</span>
  </div>
</template>

<script>
import { ImageOff } from 'lucide-vue-next';

export default {
  name: 'FallbackImage',
  components: { ImageOff },
  inheritAttrs: false,
  props: {
    src: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  data() {
    return {
      hasError: false,
    };
  },
  watch: {
    src() {
      this.hasError = false;
    },
  },
};
</script>

<style scoped>
.fallback-image {
  min-width: 2rem;
  min-height: 2rem;
  gap: 0.25rem;
}
.fallback-image__text {
  font-size: 0.65em;
  line-height: 1.2;
  text-align: center;
  padding: 0 0.25rem;
}
</style>
