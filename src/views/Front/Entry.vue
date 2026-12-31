<template>
  <div class="home">
    <HomeHero />
    <HomePicks />
    <HomeCities />
    <HomeCafes />
    <HomeSubscribe />
  </div>
</template>

<script setup>
import HomeHero from '@/components/Front/Index/HomeHero.vue';
import HomePicks from '@/components/Front/Index/Promotion/HomePicks.vue';
import HomeCities from '@/components/Front/Index/Explore/HomeCities.vue';
import HomeCafes from '@/components/Front/Index/CafeProduct/HomeCafes.vue';
import HomeSubscribe from '@/components/Front/Index/HomeSubscribe.vue';
</script>

<style scoped>
/* 波浪寬度是 200%，在這裡裁掉橫向溢出 */
.home {
  overflow-x: clip;
}

.home :deep(.home-wrap) {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 48px);
}
</style>
