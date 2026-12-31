<template>
  <!-- 橫向跑馬燈大字（純裝飾） -->
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <div v-for="n in 2" :key="n" class="marquee__group">
        <template v-for="m in 3" :key="m">
          <span class="marquee__ghost">Find your corner</span>
          <span class="marquee__dot">✦</span>
          <span class="marquee__solid">尋找你的寧靜角落</span>
          <span class="marquee__dot">✦</span>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee 48s linear infinite;
}

.marquee__group {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding-right: 2rem;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  font-weight: 900;
  color: var(--color-brand-deep);
}

.marquee__ghost {
  font-family: var(--font-kanit);
  text-transform: uppercase;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--color-brand-deep);
}

.marquee__solid {
  font-size: 0.82em;
  letter-spacing: 0.04em;
}

.marquee__dot {
  font-size: 0.4em;
  color: var(--color-explore-mid);
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }
}
</style>
