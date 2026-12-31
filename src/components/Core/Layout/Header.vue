<template>
  <nav class="fixed top-0 w-full z-[100] text-white">
    <div class="relative w-full px-4 flex items-center justify-end py-3 min-h-[72px]">

      <!-- Logo: fades out gradually within the first 100px of scroll -->
      <router-link
        to="/"
        class="logo-anchor"
        :class="{ 'pointer-events-none': logoOpacity === 0 }"
        :style="{ opacity: logoOpacity }"
      >
        <img
          src="@/assets/images/logo_coffeetprint.svg"
          class="logo-img"
          :class="{ 'logo-img--brand': isLightRoute && !menuOpen }"
          alt="Coffeetprint"
        />
      </router-link>

      <!-- 圓形選單按鈕：點了才打開整頁選單 -->
      <button
        class="menu-toggle"
        :class="{ 'menu-toggle--open': menuOpen }"
        :aria-label="menuOpen ? '收合選單' : '開啟選單'"
        aria-controls="site-menu"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      >
        <i></i><i></i>
        <span v-if="!menuOpen && cartStore.count > 0" class="menu-toggle__dot" aria-hidden="true" />
      </button>

      <!-- 整頁選單：像倒咖啡一樣從上方流下來 -->
      <Teleport to="body">
        <div
          id="site-menu"
          ref="menuRef"
          class="site-menu"
          :class="{ 'site-menu--open': menuOpen }"
          :inert="menuOpen ? null : ''"
        >
          <div class="site-menu__top">
            <button
              type="button"
              class="site-menu__pill"
              :aria-label="locale === 'zh-TW' ? 'Switch to English' : '切換為中文'"
              @click="toggleLocale"
            >
              <span :class="{ 'is-on': locale !== 'zh-TW' }">EN</span> ／ <span :class="{ 'is-on': locale === 'zh-TW' }">中文</span>
            </button>
            <button type="button" class="site-menu__pill site-menu__pill--cart" @click="openCart(); closeMenu()">
              {{ t('nav.cart') }} <i>{{ cartStore.count }}</i>
            </button>
          </div>
          <nav class="site-menu__nav" aria-label="主選單">
            <router-link v-for="(link, i) in MENU_LINKS" :key="link.to" :to="link.to" @click="closeMenu">
              <span>{{ String(i + 1).padStart(2, '0') }}</span>{{ t(link.label) }}
            </router-link>
          </nav>
          <svg class="site-menu__drip" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0H1440V40Q1260 120 1000 70T520 80T0 50Z" />
          </svg>
        </div>
      </Teleport>
    </div>
  </nav>

  <!-- Mobile: Products 篩選按鈕，固定在漢堡選單按鈕正下方 -->
  <div
    v-if="isProductsRoute"
    class="md:hidden fixed top-[84px] right-4 z-[90] transition-opacity duration-200"
    :class="{ 'opacity-0 pointer-events-none': menuOpen }"
  >
    <button class="icon-square" aria-label="開啟篩選" @click="openProductFilter">
      <SlidersHorizontal :size="18" class="text-white" />
    </button>
  </div>

  <ToggleCart />
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { SlidersHorizontal } from 'lucide-vue-next';
import ToggleCart from '../Modal/ToggleCart.vue';
import { emitter } from '@/emitter';
import { useLocale, type Locale } from '@/i18n';
import { useFocusTrap } from '@/composables/useFocusTrap';
import { useCartStore } from '@/stores/cart';

const { t } = useI18n();
const { locale, setLocale } = useLocale();
const cartStore = useCartStore();

const FADE_DISTANCE = 100;

const scrollY = ref(0);
const menuOpen = ref(false);
const menuRef = ref<HTMLElement | null>(null);
const route = useRoute();

useFocusTrap(menuRef, menuOpen);

const MENU_LINKS = [
  { to: '/products', label: 'nav.products' },
  { to: '/favorite', label: 'nav.favorites' },
  { to: '/posts', label: 'nav.blog' },
  { to: '/about', label: 'nav.about' },
];

const logoOpacity = computed(() => (menuOpen.value ? 1 : Math.max(0, 1 - scrollY.value / FADE_DISTANCE)));
// 頁首底色為淺色的頁面，logo 改用咖啡色才看得清楚
const LIGHT_ROUTES = ['CartList', 'CartOrderForm', 'OrderPayment', 'OrderComplete', 'ProductDetail', 'PostDetail', 'Favorite', 'ErrorPage'];
const isLightRoute = computed(() => LIGHT_ROUTES.includes(route.name as string));
const isProductsRoute = computed(() => route.name === 'Products');

function openProductFilter() {
  emitter.emit('openProductFilter');
}

function openCart() {
  emitter.emit('openCart');
}

function toggleLocale() {
  setLocale(locale.value === 'zh-TW' ? 'en' : 'zh-TW' as Locale);
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}

function handleScroll() {
  scrollY.value = window.scrollY;
}

function handleEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu();
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('keydown', handleEscape);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('keydown', handleEscape);
});

watch(route, () => {
  menuOpen.value = false;
  scrollY.value = 0;
});
</script>

<style scoped>
.logo-anchor {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: opacity 0.1s linear;
  outline: none;
}

.logo-img {
  display: block;
  width: 200px;
  height: 37px;
  object-fit: contain;
  filter: brightness(0) invert(1);
  mix-blend-mode: difference;
}

.icon-square {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--color-brand-deep);
  color: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  border: none;
  padding: 0;
  line-height: 0;
}

/* 768–1279px 置中的 logo 會被導覽列蓋到，改為靠左 */
@media (min-width: 768px) and (max-width: 1279px) {
  .logo-anchor {
    left: 1rem;
    transform: translateY(-50%);
  }

  .logo-img {
    width: 170px;
  }
}

.logo-img--brand {
  filter: brightness(0) saturate(100%) invert(28%) sepia(24%) saturate(1450%) hue-rotate(336deg) brightness(94%);
  mix-blend-mode: normal;
}

/* 圓形選單按鈕 */
.menu-toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-brand-deep);
  color: #fff;
  cursor: pointer;
  transition: transform 0.3s, background 0.3s, color 0.3s;
}

.menu-toggle:hover {
  transform: scale(1.08);
}

.menu-toggle:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.menu-toggle i {
  grid-area: 1 / 1;
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition: transform 0.3s;
}

.menu-toggle i:first-child {
  transform: translateY(-4px);
}

.menu-toggle i:nth-child(2) {
  transform: translateY(4px);
}

.menu-toggle--open {
  background: var(--color-paper);
  color: var(--color-brand-deep);
}

.menu-toggle--open i:first-child {
  transform: rotate(45deg);
}

.menu-toggle--open i:nth-child(2) {
  transform: rotate(-45deg);
}

.menu-toggle__dot {
  position: absolute;
  top: 9px;
  right: 9px;
  width: 10px;
  height: 10px;
  border: 2px solid var(--color-brand-deep);
  border-radius: 50%;
  background: var(--color-paper);
}

@media (prefers-reduced-motion: reduce) {
  .menu-toggle,
  .menu-toggle i {
    transition: none;
  }
}
</style>

<!-- Global styles for Teleport overlay (not scoped) -->
<style>
.site-menu {
  position: fixed;
  inset: 0;
  z-index: 95;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 104px clamp(20px, 4vw, 48px) 2rem;
  background: var(--color-brand-deep);
  color: var(--color-paper);
  visibility: hidden;
  transform: translateY(-125%);
  transition: transform 0.95s cubic-bezier(0.65, 0, 0.25, 1), visibility 0s 0.95s;
}

.site-menu--open {
  visibility: visible;
  transform: none;
  transition: transform 0.95s cubic-bezier(0.65, 0, 0.25, 1);
}

/* 下緣不規則的波浪，像液體往下流 */
.site-menu__drip {
  position: absolute;
  top: calc(100% - 1px);
  left: 0;
  display: block;
  width: 100%;
  height: 18vh;
  fill: var(--color-brand-deep);
  pointer-events: none;
}

.site-menu__top {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  width: 100%;
  max-width: 1184px;
  margin: 0 auto clamp(1.2rem, 3vh, 2.2rem);
}

.site-menu__pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  height: 46px;
  padding: 0 1.2rem;
  border: 1px solid rgba(251, 249, 246, 0.6);
  border-radius: 999px;
  color: var(--color-paper);
  font-size: 15px;
  letter-spacing: 0.06em;
  cursor: pointer;
  transition: background 0.3s;
}

.site-menu__pill:hover {
  background: rgba(251, 249, 246, 0.14);
}

.site-menu__pill .is-on {
  font-weight: 700;
}

.site-menu__pill:not(.site-menu__pill--cart) span:not(.is-on) {
  opacity: 0.7;
}

.site-menu__pill--cart {
  border-color: var(--color-paper);
  background: var(--color-paper);
  color: var(--color-brand-deep);
  font-weight: 700;
}

.site-menu__pill--cart:hover {
  background: #fff;
}

.site-menu__pill--cart i {
  display: grid;
  place-items: center;
  min-width: 24px;
  height: 24px;
  padding: 0 0.3rem;
  border-radius: 50%;
  background: var(--color-brand-deep);
  color: #fff;
  font: 800 12px/1 var(--font-kanit);
}

.site-menu__nav {
  width: 100%;
  max-width: 1184px;
  margin: 0 auto;
}

.site-menu__nav a {
  display: flex;
  align-items: baseline;
  gap: 1.5rem;
  padding: 0.35em 0;
  border-bottom: 1px solid rgba(251, 249, 246, 0.2);
  color: var(--color-paper);
  font: 900 clamp(2rem, 6.4vw, 5rem) / 1.2 var(--font-serif);
  text-decoration: none;
  transition: padding 0.4s, color 0.3s;
}

.site-menu__nav a:hover,
.site-menu__nav a.router-link-active {
  padding-left: 1.5rem;
  color: #f0be8c;
}

.site-menu__nav a span {
  font: 800 13px/1 var(--font-kanit);
  letter-spacing: 0.2em;
  opacity: 0.75;
}

.site-menu__pill:focus-visible,
.site-menu__nav a:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .site-menu,
  .site-menu--open {
    transition: none;
  }
}
</style>
