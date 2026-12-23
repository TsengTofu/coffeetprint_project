<template>
  <div
    class="p-0 h-[350px] bg-[url('@/assets/images/cart.jpg')] bg-cover bg-bottom flex items-center justify-center relative after:content-[''] after:bg-top after:bg-[url('@/assets/images/wave.svg')] after:bg-cover after:bg-no-repeat after:block after:w-full after:h-[150px] after:absolute after:bottom-[-80px] after:z-[1] max-xs:bg-[url('@/assets/images/cart_s.jpg')] max-xs:after:bg-[url('@/assets/images/wave_s.svg')] max-xs:after:h-[110px] max-xs:after:bottom-[-50px]"
  >
    <div class="text-justify max-xs:bg-white/80 max-xs:p-4">
      <p class="font-bold text-[2rem] mb-2">{{ main_title }}</p>
      <span class="font-medium">{{ vice_title }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  main_title: String,
  vice_title: String,
});
</script>
