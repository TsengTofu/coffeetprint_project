<template>
  <section
    ref="heroRef"
    class="hero"
    @pointermove="onPointerMove"
    @pointerleave="goHome"
    @pointercancel="goHome"
    @pointerup="onPointerUp"
  >
    <img class="hero__bg" :src="heroImg" alt="窗邊的藍色沙發座位與兩張圓桌" />
    <!-- 同一張照片的清晰版，只透過拱門形狀露出 -->
    <img ref="sharpRef" class="hero__bg hero__sharp" :src="heroImg" alt="" aria-hidden="true" :style="{ clipPath }" />

    <div class="hero__stage">
      <h1 class="hero__line hero__line--a" aria-label="尋找你的寧靜角落" data-aos="fade-up">尋找你的</h1>
      <div ref="archRef" class="hero__arch"><img :src="heroImg" alt="" aria-hidden="true" /></div>
      <div class="hero__badge" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs>
            <path id="hero-badge-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
          </defs>
          <text font-family="Kanit,sans-serif" font-weight="800" font-size="9.4" letter-spacing="2.1" fill="currentColor">
            <textPath href="#hero-badge-circle">FIND YOUR CORNER ✦ COFFEETPRINT ✦</textPath>
          </text>
        </svg>
        <span>✦</span>
      </div>
      <p class="hero__line hero__line--b" aria-hidden="true" data-aos="fade-up" data-aos-delay="120">寧靜角落</p>
      <div class="hero__foot" data-aos="fade-up" data-aos-delay="240">
        <p>還在煩惱要去哪發呆、聚餐、放鬆嗎？我們替你走進巷子，把值得坐下來的地方留給你。</p>
        <RouterLink to="/products" class="hero__cta">開始探索 <i aria-hidden="true">→</i></RouterLink>
      </div>
    </div>

    <WaveDivider color="#FBF9F6" inside />
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import heroImg from '@/assets/images/index_bg.png';
import WaveDivider from './WaveDivider.vue';

const heroRef = ref(null);
const archRef = ref(null);
const sharpRef = ref(null);
const clipPath = ref('inset(50%)');

// 拱門相對原位的偏移（目標值與目前值），用 rAF 做緩動
let tx = 0;
let ty = 0;
let cx = 0;
let cy = 0;
let raf = 0;

function updateClip() {
  const hero = heroRef.value;
  const arch = archRef.value;
  if (!hero || !arch || !sharpRef.value) return;
  const img = sharpRef.value;
  const h = hero.getBoundingClientRect();
  const a = arch.getBoundingClientRect();
  const r = a.width / 2;
  // 手機版照片比區塊高（見下方樣式），裁切範圍要以照片自己的框為準
  const top = h.top + img.offsetTop;
  const bottom = top + img.offsetHeight;
  clipPath.value = `inset(${a.top - top}px ${h.right - a.right}px ${bottom - a.bottom}px ${a.left - h.left}px round ${r}px ${r}px 14px 14px)`;
}

function step() {
  cx += (tx - cx) * 0.14;
  cy += (ty - cy) * 0.14;
  heroRef.value?.style.setProperty('--dx', `${cx}px`);
  heroRef.value?.style.setProperty('--dy', `${cy}px`);
  updateClip();
  raf = Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3 ? requestAnimationFrame(step) : 0;
}

function run() {
  if (!raf) raf = requestAnimationFrame(step);
}

// 只在拱門附近的固定範圍內跟著指標移動，離開就回到原位
function onPointerMove(e) {
  const a = archRef.value.getBoundingClientRect();
  const dx = e.clientX - (a.left + a.width / 2 - cx);
  const dy = e.clientY - (a.top + a.height / 2 - cy);
  if (Math.abs(dx) > a.width * 0.95 || Math.abs(dy) > a.height * 0.62) {
    tx = 0;
    ty = 0;
  } else {
    const mx = a.width * 0.6;
    const my = a.height * 0.22;
    tx = Math.max(-mx, Math.min(dx, mx));
    ty = Math.max(-my, Math.min(dy, my));
  }
  run();
}

function goHome() {
  tx = 0;
  ty = 0;
  run();
}

function onPointerUp(e) {
  if (e.pointerType !== 'mouse') goHome();
}

onMounted(() => {
  updateClip();
  window.addEventListener('resize', updateClip);
  window.addEventListener('load', updateClip);
  // AOS 進場動畫結束後位置才固定，再對一次
  setTimeout(updateClip, 600);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateClip);
  window.removeEventListener('load', updateClip);
  if (raf) cancelAnimationFrame(raf);
});
</script>

<style scoped>
.hero {
  --aw: clamp(210px, 24vw, 360px);
  --ax: 59%;
  --fs: clamp(2.4rem, 6.2vw, 5.6rem);
  --pad: clamp(20px, 4vw, 48px);
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: max(100svh, 700px);
  padding: 92px 0 clamp(80px, 10vw, 150px);
  overflow: hidden;
  background: #2a1a12;
  color: var(--color-paper);
  touch-action: pan-y;
}

.hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.08);
  animation: hero-zoom 2.2s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
}

.hero__sharp {
  z-index: 1;
  filter: brightness(1.08);
}

/* 拱門以外：略暗並模糊 */
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background: rgba(42, 22, 12, 0.3);
  -webkit-backdrop-filter: blur(7px);
  backdrop-filter: blur(7px);
  pointer-events: none;
}

@keyframes hero-zoom {
  to {
    transform: scale(1);
  }
}

.hero__stage {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--pad);
}

.hero__line {
  position: relative;
  z-index: 3;
  margin: 0;
  font: 900 var(--fs) / 1.08 var(--font-serif);
  letter-spacing: 0.02em;
  white-space: nowrap;
  color: var(--color-paper);
  text-shadow: 0 6px 40px rgba(20, 10, 4, 0.55);
}

.hero__line--b {
  margin-top: clamp(0.5rem, 4.5vw, 4rem);
  text-align: right;
}

.hero__arch,
.hero__badge {
  translate: var(--dx, 0px) var(--dy, 0px);
}

.hero__arch {
  position: absolute;
  z-index: 1;
  left: var(--ax);
  top: 44%;
  width: var(--aw);
  aspect-ratio: 3 / 4;
  border-radius: 999px 999px 14px 14px;
  transform: translate(-50%, -50%);
}

/* 漸層框線：頂端最亮，往下漸淡 */
.hero__arch::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(251, 249, 246, 0.95), rgba(251, 249, 246, 0.5) 45%, rgba(251, 249, 246, 0) 92%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}

.hero__badge {
  position: absolute;
  z-index: 4;
  left: calc(var(--ax) + var(--aw) / 2 - 34px);
  top: calc(44% - var(--aw) * 2 / 3 + 34px);
  display: grid;
  place-items: center;
  width: clamp(96px, 10vw, 136px);
  aspect-ratio: 1;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 50%;
  background: rgba(251, 249, 246, 0.14);
  color: var(--color-paper);
  -webkit-backdrop-filter: blur(12px) saturate(1.3);
  backdrop-filter: blur(12px) saturate(1.3);
}

.hero__badge svg {
  position: absolute;
  inset: 0;
  animation: hero-spin 18s linear infinite;
}

.hero__badge span {
  font: 900 1.6rem/1 var(--font-kanit);
  color: #f0be8c;
}

@keyframes hero-spin {
  to {
    transform: rotate(360deg);
  }
}

.hero__foot {
  position: relative;
  z-index: 3;
  margin-top: clamp(1.2rem, 3vw, 2.6rem);
}

.hero__foot p {
  max-width: 22em;
  margin: 0 0 1rem;
  font-size: 15px;
  line-height: 1.7;
  color: rgba(251, 249, 246, 0.9);
}

/* 毛玻璃按鈕 + 掃光 */
.hero__cta {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.35rem 0.35rem 0.35rem 1.3rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  background: rgba(251, 249, 246, 0.16);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  backdrop-filter: blur(14px) saturate(1.4);
  transition: background 0.3s;
}

.hero__cta:hover {
  background: rgba(251, 249, 246, 0.28);
}

.hero__cta:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.hero__cta i {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #c98a5a;
  color: #fff;
  font-style: normal;
  transition: transform 0.3s;
}

.hero__cta:hover i {
  transform: translateX(3px);
}

.hero__cta::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -60%;
  width: 40%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.5), transparent);
  transform: skewX(-20deg);
  animation: hero-sheen 3.8s ease-in-out infinite;
  pointer-events: none;
}

@keyframes hero-sheen {
  0%,
  55% {
    left: -60%;
  }
  100% {
    left: 130%;
  }
}

@media (max-width: 820px) {
  .hero {
    --aw: 54vw;
    --fs: 12vw;
    padding-top: 84px;
  }

  .hero__stage {
    justify-content: flex-start;
    padding-top: 2vh;
  }

  .hero__line--b {
    margin-top: 44vw;
  }

  .hero__arch {
    left: 50%;
    top: calc(var(--fs) * 1.08 + 24vw);
  }

  .hero__badge {
    left: auto;
    right: 4vw;
    top: calc(var(--fs) + 2vw);
    width: 88px;
  }
}

/* 手機直式：滿版照片裁切後拱門裡只剩牆面，改成拱門自己放一張對準桌子的照片 */
.hero__arch img {
  display: none;
}

@media (max-width: 600px) {
  .hero__sharp {
    display: none;
  }

  .hero__arch {
    overflow: hidden;
  }

  .hero__arch img {
    position: absolute;
    top: -57%;
    left: -191%;
    display: block;
    width: auto;
    max-width: none;
    height: 170%;
    filter: brightness(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__bg,
  .hero__badge svg,
  .hero__cta::after {
    animation: none;
  }

  .hero__bg {
    transform: none;
  }
}
</style>
