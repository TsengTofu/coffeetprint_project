<template>
  <p class="section-label" data-aos="fade-up">
    <span>{{ num }}</span><b>{{ zh }}</b><span>{{ en }}</span>
  </p>
</template>

<script setup>
defineProps({
  num: { type: String, required: true },
  zh: { type: String, required: true },
  en: { type: String, required: true },
});
</script>

<style scoped>
.section-label {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin: 0;
  font: 800 14px/1 var(--font-kanit);
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.section-label b {
  font: 700 15px/1 var(--font-sans);
  letter-spacing: 0.2em;
}

.section-label::after {
  content: '';
  flex: 1;
  height: 1px;
  background: currentColor;
  opacity: 0.25;
}

.section-label span,
.section-label b {
  white-space: nowrap;
}

@media (max-width: 524px) {
  .section-label {
    gap: 0.6rem;
    font-size: 12px;
    letter-spacing: 0.14em;
  }

  .section-label b {
    font-size: 14px;
    letter-spacing: 0.14em;
  }
}
</style>
