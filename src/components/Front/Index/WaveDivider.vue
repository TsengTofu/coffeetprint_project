<template>
  <!-- 區塊交界的波浪：兩層反向緩慢流動（純裝飾） -->
  <svg
    class="wave"
    :class="{ 'wave--flip': flip, 'wave--inside': inside }"
    viewBox="0 0 2880 120"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path class="wave__back" :fill="color" :d="BACK" />
    <path :fill="color" :d="FRONT" />
  </svg>
</template>

<script setup>
defineProps({
  color: { type: String, required: true },
  flip: { type: Boolean, default: false },
  // true：貼在區塊內側底部（用在主視覺），否則疊在區塊上緣之外
  inside: { type: Boolean, default: false },
});

const FRONT = 'M0 60Q360 -24 720 60T1440 60T2160 60T2880 60T3600 60T4320 60T5040 60V121H0Z';
const BACK = 'M-500 46Q-140 -38 220 46T940 46T1660 46T2380 46T3100 46T3820 46T4540 46V121H-500Z';
</script>

<style scoped>
.wave {
  position: absolute;
  left: 0;
  bottom: calc(100% - 1px);
  display: block;
  width: 200%;
  height: clamp(48px, 7.5vw, 112px);
  pointer-events: none;
}

.wave--inside {
  bottom: -1px;
  z-index: 2;
}

.wave--flip {
  transform: scaleX(-1);
}

.wave path {
  animation: wave-flow 16s linear infinite;
}

.wave .wave__back {
  opacity: 0.25;
  animation-duration: 27s;
  animation-direction: reverse;
}

@keyframes wave-flow {
  to {
    transform: translateX(-1440px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wave path {
    animation: none;
  }
}
</style>
