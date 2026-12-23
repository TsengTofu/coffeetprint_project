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
        <img src="@/assets/images/logo_coffeetprint.svg" class="logo-img" alt="Coffeetprint" />
      </router-link>

      <!-- Single menu button group -->
      <div class="relative" ref="menuRef">

        <!-- Desktop: morphing block (md and above) -->
        <div
          class="menu-block hidden md:flex items-center cursor-pointer select-none relative"
          :class="{ 'menu-block--open': menuOpen }"
          @click="toggleMenu"
        >
          <!-- Expandable nav + actions area (pr-12 reserves space for hamburger) -->
          <div class="menu-links flex items-center pl-4 pr-12">
            <router-link to="/products" class="menu-link" @click.stop="closeMenu">{{ t('nav.products') }}</router-link>
            <router-link to="/about" class="menu-link" @click.stop="closeMenu">{{ t('nav.about') }}</router-link>
            <router-link to="/posts" class="menu-link" @click.stop="closeMenu">{{ t('nav.blog') }}</router-link>
            <router-link to="/favorite" class="menu-link" @click.stop="closeMenu">{{ t('nav.favorites') }}</router-link>

            <!-- Divider -->
            <span class="block h-5 w-px bg-white/30 mx-2 flex-shrink-0" />

            <!-- Language toggle -->
            <button class="menu-action-btn" @click.stop="toggleLocale">
              {{ locale === 'zh-TW' ? 'EN' : '中' }}
            </button>

            <!-- Cart -->
            <button class="menu-action-btn" @click.stop="openCart">
              <span class="relative inline-flex">
                <ShoppingCart :size="16" class="text-white" />
                <span
                  v-if="cartStore.count > 0"
                  class="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-white ring-2 ring-[var(--color-brand)]"
                />
              </span>
            </button>
          </div>

          <!-- Hamburger zone: pinned to right edge via absolute positioning -->
          <div class="absolute right-0 top-0 bottom-0 w-12 flex items-center justify-center">
            <Menu :size="18" class="text-white block" />
          </div>
        </div>

        <!-- Mobile: square button (below md) -->
        <div class="md:hidden">
          <button
            class="icon-square"
            aria-label="開啟選單"
            aria-controls="mobile-full-menu"
            :aria-expanded="menuOpen"
            @click="toggleMenu"
          >
            <X v-show="menuOpen" :size="18" class="text-white" />
            <Menu v-show="!menuOpen" :size="18" class="text-white" />
          </button>
        </div>

        <!-- Mobile: full-screen overlay via Teleport -->
        <Teleport to="body">
          <Transition name="overlay-fade">
            <div v-if="menuOpen" id="mobile-full-menu" ref="mobileMenuRef" class="mobile-full-menu">
              <nav class="mobile-full-menu__nav">
                <router-link to="/products" @click="closeMenu">{{ t('nav.products') }}</router-link>
                <router-link to="/about" @click="closeMenu">{{ t('nav.about') }}</router-link>
                <router-link to="/posts" @click="closeMenu">{{ t('nav.blog') }}</router-link>
                <router-link to="/favorite" @click="closeMenu">{{ t('nav.favorites') }}</router-link>
              </nav>
              <div class="mobile-full-menu__actions">
                <button @click="toggleLocale">
                  {{ locale === 'zh-TW' ? 'EN' : '中文' }}
                </button>
                <button @click="openCart(); closeMenu()">
                  <span class="relative inline-flex">
                    <ShoppingCart :size="18" />
                    <span
                      v-if="cartStore.count > 0"
                      class="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-white ring-2 ring-[var(--color-brand)]"
                    />
                  </span>
                  <span>{{ t('nav.cart') }}</span>
                </button>
              </div>
            </div>
          </Transition>
        </Teleport>

      </div>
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
import { Menu, X, ShoppingCart, SlidersHorizontal } from 'lucide-vue-next';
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
const mobileMenuRef = ref<HTMLElement | null>(null);
const route = useRoute();

useFocusTrap(mobileMenuRef, menuOpen);

const logoOpacity = computed(() => (menuOpen.value ? 1 : Math.max(0, 1 - scrollY.value / FADE_DISTANCE)));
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

function handleClickOutside(e: MouseEvent) {
  if (menuOpen.value && menuRef.value && !menuRef.value.contains(e.target as Node)) {
    menuOpen.value = false;
  }
}

function handleEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu();
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('click', handleClickOutside);
  document.addEventListener('keydown', handleEscape);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('click', handleClickOutside);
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
  width: 240px;
  height: 44px;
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
  background: var(--color-brand);
  color: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  border: none;
  padding: 0;
  line-height: 0;
}

/* Desktop morphing menu block */
.menu-block {
  height: 48px;
  width: 48px;
  border-radius: 12px;
  background: var(--color-brand);
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
  transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              border-radius 0.35s ease;
}

.menu-block--open {
  width: clamp(300px, 34vw, 400px);
  border-radius: 24px;
}

.menu-links {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
  flex: 1;
  overflow: hidden;
}

.menu-block--open .menu-links {
  opacity: 1;
  pointer-events: auto;
  transition: opacity 0.25s 0.15s ease;
}

.menu-link {
  padding: 0.5rem 0.625rem;
  color: white;
  font-weight: 700;
  font-size: 0.8125rem;
  white-space: nowrap;
  text-decoration: none;
}

.menu-link:hover {
  color: rgba(255, 255, 255, 0.75);
}

.menu-action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem 0.625rem;
  color: white;
  font-weight: 700;
  font-size: 0.8125rem;
  font-family: monospace;
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 6px;
  flex-shrink: 0;
}

.menu-action-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
</style>

<!-- Global styles for Teleport overlay (not scoped) -->
<style>
.mobile-full-menu {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--color-brand);
  z-index: 95;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 2rem;
  padding: 6rem 2rem 4rem;
}

@media (min-width: 768px) {
  .mobile-full-menu {
    display: none;
  }
}

.mobile-full-menu__nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
}

.mobile-full-menu__nav a {
  display: block;
  width: 100%;
  text-align: center;
  padding: 1.25rem;
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  border-radius: 14px;
  transition: background 0.15s;
}

.mobile-full-menu__nav a:hover,
.mobile-full-menu__nav a:active {
  background: rgba(0, 0, 0, 0.12);
}

.mobile-full-menu__actions {
  display: flex;
  gap: 1rem;
  width: 100%;
}

.mobile-full-menu__actions button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  border-radius: 14px;
  color: white;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
}

.mobile-full-menu__actions button:hover {
  background: rgba(255, 255, 255, 0.25);
}

.overlay-fade-enter-active,
.overlay-fade-leave-active {
  transition: opacity 0.25s ease;
}

.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}
</style>
