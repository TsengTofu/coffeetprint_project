<script setup>
import { cn } from "@/lib/utils";

const props = defineProps({
  class: {
    type: [Boolean, null, String, Object, Array],
    required: false,
    skipCheck: true,
  },
});
</script>

<template>
  <div
    data-slot="sheet-footer"
    :class="cn('flex items-center justify-end gap-2 px-6 py-4 border-t bg-background sticky bottom-0', props.class)"
  >
    <slot />
  </div>
</template>
