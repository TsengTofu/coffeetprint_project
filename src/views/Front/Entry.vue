<template>
  <div class="snap-section"><LandingPage /></div>
  <CafePromotionCarousel />
  <ExploreCafe />
  <CafeListWrapper />
  <Subscribe />
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import LandingPage from "@/components/Front/Index/LandingPage.vue";
import CafePromotionCarousel from "@/components/Front/Index/Promotion/CafePromotionCarousel.vue";
import ExploreCafe from "@/components/Front/Index/Explore/ExploreCafe.vue";
import CafeListWrapper from "@/components/Front/Index/CafeProduct/CafeListWrapperC.vue";
import Subscribe from "@/components/Front/About/Subscribe/Subscribe.vue";

// The browser's proximity snap-back radius is roughly the size of the snap
// target (the 100vh hero), so re-enabling snap any sooner than that still
// yanks the page back to top while it's mid-fade. Only re-arm once the hero
// has fully scrolled out of view.
function handleScroll() {
  document.documentElement.classList.toggle("snap-homepage", window.scrollY >= window.innerHeight);
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.documentElement.classList.remove("snap-homepage");
});
</script>

<style scoped>
.snap-section {
  scroll-snap-align: start;
  height: 100vh;
  overflow: hidden;
}
</style>
