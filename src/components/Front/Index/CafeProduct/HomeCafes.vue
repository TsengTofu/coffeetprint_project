<template>
  <section class="cafes">
    <WaveDivider color="#ECE6DE" flip />
    <div class="home-wrap">
      <SectionLabel num="03" zh="發現咖啡廳" en="Corner everywhere" />
      <div class="cafes__head" data-aos="fade-up">
        <h2>轉角，<br />都有<em>一間</em>。</h2>
        <p aria-hidden="true">DRAG ←→</p>
      </div>
    </div>

    <ErrorState v-if="error" message="出了點錯誤，請稍後再嘗試，謝謝。" action-label="重新載入" @action="getCafes" />
    <div v-else-if="featured" class="cafes__mix" data-aos="fade-up">
      <div>
        <article class="card card--big" role="link" tabindex="0" @click="open(featured)" @keydown.enter.self="open(featured)">
          <div class="card__photo">
            <img :src="featured.imageUrl || cafeDefaultImg" :alt="featured.title" draggable="false" @error="onImgError" />
            <button
              type="button"
              class="card__fav"
              :aria-label="(isFavorite(featured) ? '從收藏移除 ' : '加入收藏 ') + featured.title"
              :aria-pressed="isFavorite(featured)"
              @click.stop="toggleFavorite(featured.id)"
            >
              <Star :size="17" :fill="isFavorite(featured) ? 'currentColor' : 'none'" />
            </button>
          </div>
          <small>N°01　本週首選</small>
          <h3>{{ featured.title }}</h3>
          <p>
            <span>台灣｜{{ featured.area }}</span>
            <b>
              NT$ {{ featured.price.toLocaleString() }}
              <button type="button" class="card__add" :aria-label="'加入購物車 ' + featured.title" @click.stop="addToCart(featured.id)">
                <Plus :size="14" />
              </button>
            </b>
          </p>
        </article>
      </div>

      <div
        ref="stripRef"
        class="cafes__strip"
        :class="{ 'is-dragging': dragging }"
        tabindex="0"
        aria-label="咖啡廳列表，可左右捲動"
        @pointerdown="onDown"
        @click.capture="onClickCapture"
      >
        <article
          v-for="(cafe, i) in others"
          :key="cafe.id"
          class="card"
          role="link"
          tabindex="0"
          @click="open(cafe)"
          @keydown.enter.self="open(cafe)"
        >
          <div class="card__photo">
            <img :src="cafe.imageUrl || cafeDefaultImg" :alt="cafe.title" draggable="false" @error="onImgError" />
            <button
              type="button"
              class="card__fav"
              :aria-label="(isFavorite(cafe) ? '從收藏移除 ' : '加入收藏 ') + cafe.title"
              :aria-pressed="isFavorite(cafe)"
              @click.stop="toggleFavorite(cafe.id)"
            >
              <Star :size="17" :fill="isFavorite(cafe) ? 'currentColor' : 'none'" />
            </button>
          </div>
          <small>N°{{ String(i + 2).padStart(2, '0') }}</small>
          <h3>{{ cafe.title }}</h3>
          <p>
            <span>台灣｜{{ cafe.area }}</span>
            <b>
              NT$ {{ cafe.price.toLocaleString() }}
              <button type="button" class="card__add" :aria-label="'加入購物車 ' + cafe.title" @click.stop="addToCart(cafe.id)">
                <Plus :size="14" />
              </button>
            </b>
          </p>
        </article>
        <RouterLink to="/products" class="cafes__more" draggable="false">
          <span>還有更多<br />寶藏餐廳</span>
          <i aria-hidden="true"><ArrowRight :size="18" /></i>
        </RouterLink>
      </div>
    </div>

    <Marquee class="cafes__marquee" />
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { Star, Plus, ArrowRight } from 'lucide-vue-next';
import axios from 'axios';
import { toast } from 'vue-sonner';
import { emitter } from '@/emitter';
import LocalStorageSupport from '@/Support/LocalStorageSupport';
import ErrorState from '@/components/Core/ErrorState.vue';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';
import SectionLabel from '../SectionLabel.vue';
import WaveDivider from '../WaveDivider.vue';
import Marquee from '../Marquee.vue';

// 首頁最多顯示幾間（1 間大圖 + 其餘小卡）
const LIMIT = 8;

const router = useRouter();
const cafes = ref([]);
const error = ref(false);
const favoriteList = ref([]);
const isProcess = ref(false);

const featured = computed(() => cafes.value[0]);
const others = computed(() => cafes.value.slice(1, LIMIT));

const fail = () => toast.error('出了點錯誤，請稍後再嘗試，謝謝。');

function getCafes() {
  error.value = false;
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/products?page=1`;
  axios
    .get(url)
    .then((response) => {
      if (response.data.success) cafes.value = response.data.products;
      else error.value = true;
    })
    .catch(() => {
      error.value = true;
    });
}

function open(cafe) {
  router.push(`/detail/${cafe.id}`);
}

function onImgError(e) {
  e.target.src = cafeDefaultImg;
}

const isFavorite = (cafe) => favoriteList.value.includes(cafe.id);

function toggleFavorite(id) {
  const i = favoriteList.value.indexOf(id);
  if (i !== -1) {
    favoriteList.value.splice(i, 1);
    toast('已成功移除我的最愛！');
  } else {
    favoriteList.value.push(id);
    toast('已成功加入我的最愛！');
  }
}

watch(
  favoriteList,
  () => {
    LocalStorageSupport('CoffeetPrintFavorite').saveItem(favoriteList.value);
  },
  { deep: true },
);

function addToCart(id) {
  if (isProcess.value) return;
  isProcess.value = true;
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/cart`;
  axios
    .post(url, { data: { product_id: id, qty: 1 } })
    .then((response) => {
      if (response.data.success) {
        toast('成功加入購物車！');
        emitter.emit('updateCartList');
      } else {
        fail();
      }
    })
    .catch(fail)
    .finally(() => {
      isProcess.value = false;
    });
}

// 滑鼠拖曳橫向捲動（觸控裝置用原生捲動）
const stripRef = ref(null);
const dragging = ref(false);
let down = false;
let moved = false;
let startX = 0;
let startLeft = 0;

function onDown(e) {
  if (e.pointerType !== 'mouse') return;
  down = true;
  moved = false;
  startX = e.clientX;
  startLeft = stripRef.value.scrollLeft;
}

function onMove(e) {
  if (!down) return;
  const d = e.clientX - startX;
  if (Math.abs(d) > 4) {
    moved = true;
    dragging.value = true;
  }
  stripRef.value.scrollLeft = startLeft - d;
}

function onUp() {
  down = false;
  dragging.value = false;
}

// 拖曳結束時放開滑鼠不算點擊，避免誤開店家頁
function onClickCapture(e) {
  if (!moved) return;
  e.preventDefault();
  e.stopPropagation();
  moved = false;
}

onMounted(() => {
  favoriteList.value = LocalStorageSupport('CoffeetPrintFavorite').getItem() || [];
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  getCafes();
});

onUnmounted(() => {
  window.removeEventListener('pointermove', onMove);
  window.removeEventListener('pointerup', onUp);
});
</script>

<style scoped>
.cafes {
  --pad: clamp(20px, 4vw, 48px);
  position: relative;
  padding: clamp(3rem, 6vw, 5rem) 0 clamp(5rem, 10vw, 9rem);
  background: var(--color-sand);
  color: var(--color-ink);
}

.cafes__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin: clamp(2rem, 4vw, 3rem) 0 clamp(2rem, 4vw, 3.2rem);
}

.cafes__head h2 {
  margin: 0;
  font: 900 clamp(2.2rem, 5.6vw, 4.8rem) / 1.2 var(--font-serif);
  color: var(--color-brand-deep);
}

.cafes__head h2 em {
  font-style: normal;
  color: var(--color-explore);
}

.cafes__head p {
  margin: 0 0 0.6rem;
  font: 500 11px/1 var(--font-kanit);
  letter-spacing: 0.22em;
  white-space: nowrap;
  color: #6f645f;
}

/* 左邊一張大圖，右邊兩排可橫向拖曳的小卡 */
.cafes__mix {
  display: grid;
  grid-template-columns: clamp(280px, 31vw, 430px) minmax(0, 1fr);
  gap: clamp(1.25rem, 2.5vw, 2.25rem);
  padding-left: max(var(--pad), calc((100vw - 1280px) / 2 + var(--pad)));
}

.cafes__strip {
  display: grid;
  grid-template-rows: repeat(2, auto);
  grid-auto-flow: column;
  grid-auto-columns: clamp(150px, 15.5vw, 205px);
  align-content: start;
  gap: clamp(1.1rem, 2vw, 1.75rem) clamp(1rem, 1.8vw, 1.5rem);
  padding: 0 var(--pad) 1rem 0;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  cursor: grab;
}

.cafes__strip::-webkit-scrollbar {
  display: none;
}

.cafes__strip.is-dragging {
  scroll-snap-type: none;
  cursor: grabbing;
}

.card {
  scroll-snap-align: start;
  cursor: pointer;
}

.card__photo {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 10px;
  background: #ddd4c9;
}

.card--big .card__photo {
  aspect-ratio: 4 / 5;
  border-radius: 999px 999px 14px 14px;
}

.card__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  -webkit-user-drag: none;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.card:hover .card__photo img {
  transform: scale(1.07);
}

.card__fav {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(27, 18, 13, 0.55);
  color: #fff;
  cursor: pointer;
}

.card__fav:hover {
  background: rgba(27, 18, 13, 0.85);
}

.card small {
  display: block;
  margin-top: 0.9rem;
  font: 800 11px/1 var(--font-kanit);
  letter-spacing: 0.2em;
  color: var(--color-explore);
}

.card h3 {
  margin: 0.35rem 0 0.1rem;
  overflow: hidden;
  font: 700 16px/1.4 var(--font-sans);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card--big h3 {
  font: 900 1.5rem/1.4 var(--font-serif);
  color: var(--color-brand-deep);
}

.card p {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0;
  font-size: 12px;
  color: #6f645f;
}

.card p span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card p b {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  font-weight: 500;
  color: var(--color-ink);
}

.card__add {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin-left: 0.5rem;
  border: 1px solid rgba(27, 18, 13, 0.3);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
}

.card__add:hover {
  border-color: var(--color-brand-deep);
  background: var(--color-brand-deep);
  color: #fff;
}

.cafes__more {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-self: start;
  aspect-ratio: 1;
  padding: 1.1rem;
  border-radius: 10px;
  background: var(--color-brand-deep);
  color: var(--color-paper);
  font: 900 1.15rem/1.4 var(--font-serif);
  text-decoration: none;
  scroll-snap-align: start;
  transition: background 0.3s;
}

.cafes__more:hover {
  background: var(--color-explore);
}

.cafes__more i {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(251, 249, 246, 0.6);
  border-radius: 50%;
}

.card:focus-visible,
.card__fav:focus-visible,
.card__add:focus-visible,
.cafes__more:focus-visible,
.cafes__strip:focus-visible {
  outline: 2px solid var(--color-explore-mid);
  outline-offset: 3px;
}

.cafes__marquee {
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

@media (max-width: 820px) {
  .cafes__mix {
    grid-template-columns: 1fr;
    padding-left: var(--pad);
  }

  .cafes__mix > div:first-child {
    padding-right: var(--pad);
  }

  .cafes__strip {
    grid-auto-columns: 46vw;
  }
}

@media (prefers-reduced-motion: reduce) {
  .card__photo img {
    transition: none;
  }
}
</style>
