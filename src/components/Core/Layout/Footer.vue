<template>
  <div class="w-full bg-[#535252] text-white">
    <div class="p-4 text-center">
      <p class="m-0 text-sm">
          Copyright © {{ year }} CoffeetPrint.<br class="sm:hidden" />
          僅個人作品練習，無商業用途。
        </p>
    </div>
  </div>
</template>

<script setup>
const year = new Date().getFullYear();
</script>
