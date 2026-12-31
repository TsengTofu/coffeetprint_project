<template>
  <section class="picks">
    <div class="home-wrap">
      <SectionLabel num="01" zh="編輯嚴選" en="Editor's pick" />

      <div v-if="current" class="picks__grid">
        <RouterLink :to="'/post/detail/' + current.id" class="picks__feature" :aria-label="'閱讀：' + plainTitle(current.title)" data-aos="fade-up">
          <div class="picks__photo">
            <img :class="{ 'is-swapping': swapping }" :src="shown.imageUrl || cafeDefaultImg" :alt="plainTitle(shown.title)" @error="onImgError" />
          </div>
          <p class="picks__num" aria-hidden="true">{{ pad(shownIndex + 1) }}</p>
        </RouterLink>

        <div data-aos="fade-up" data-aos-delay="120">
          <ul class="picks__list">
            <li
              v-for="(post, i) in postList"
              v-show="i >= windowStart && i < windowStart + VISIBLE"
              :key="post.id"
              class="pick"
              :class="{ 'pick--on': i === index }"
            >
              <button type="button" class="pick__main" :aria-pressed="i === index" @mouseenter="select(i)" @focus="select(i)" @click="select(i)">
                <small>{{ pad(i + 1) }}</small>
                <span class="pick__text">
                  <span class="pick__title">{{ plainTitle(post.title) }}</span>
                  <span class="pick__meta">{{ plain(post.description) }}</span>
                  <span v-if="tagsOf(post).length" class="pick__tags">
                    <span v-for="tag in tagsOf(post)" :key="tag">#{{ tag }}</span>
                  </span>
                </span>
              </button>
              <RouterLink :to="'/post/detail/' + post.id" class="pick__go" :aria-label="'閱讀：' + plainTitle(post.title)" :tabindex="i === index ? 0 : -1">
                <ArrowRight :size="18" />
              </RouterLink>
            </li>
          </ul>

          <div v-if="postList.length > 1" class="picks__nav">
            <span>{{ pad(index + 1) }} / {{ pad(postList.length) }}</span>
            <button type="button" aria-label="上一篇" @click="select((index - 1 + postList.length) % postList.length)">
              <ArrowLeft :size="18" />
            </button>
            <button type="button" aria-label="下一篇" @click="select((index + 1) % postList.length)">
              <ArrowRight :size="18" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { plainTitle } from '@/lib/utils';
import { ref, computed, onMounted } from 'vue';
import { ArrowLeft, ArrowRight } from 'lucide-vue-next';
import axios from 'axios';
import { toast } from 'vue-sonner';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';
import SectionLabel from '../SectionLabel.vue';

// 清單一次顯示幾篇；篇數再多，版面高度也不變
const VISIBLE = 3;

const postList = ref([]);
const index = ref(0);
const shownIndex = ref(0);
const windowStart = ref(0);
const swapping = ref(false);
let swapTimer = 0;

const current = computed(() => postList.value[index.value]);
const shown = computed(() => postList.value[shownIndex.value] || {});

const pad = (n) => String(n).padStart(2, '0');
const plain = (html) => String(html || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').trim();
// 開頭是英文單字加空白的是「類型標籤」（例如 pets 寵物咖啡廳），清單只顯示一般標籤
const tagsOf = (post) => (post.tag || []).filter((t) => !/^[a-zA-Z]+\s/.test(t)).slice(0, 2);

function select(i) {
  if (i === index.value) return;
  index.value = i;
  windowStart.value = Math.min(Math.max(windowStart.value, i - VISIBLE + 1), i);
  // 先淡出舊照片，再換成新的
  swapping.value = true;
  clearTimeout(swapTimer);
  swapTimer = setTimeout(() => {
    shownIndex.value = i;
    swapping.value = false;
  }, 220);
}

function onImgError(e) {
  e.target.src = cafeDefaultImg;
}

function getPostList() {
  const url = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/articles?page=1`;
  axios
    .get(url)
    .then((response) => {
      postList.value = response.data.articles || [];
    })
    .catch(() => {
      toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
    });
}

onMounted(getPostList);
</script>

<style scoped>
.picks {
  position: relative;
  padding: clamp(4rem, 9vw, 8rem) 0 clamp(7rem, 15vw, 14rem);
  background: var(--color-paper);
  color: var(--color-ink);
}

.picks__grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: end;
  margin-top: clamp(2rem, 4vw, 3.5rem);
}

.picks__feature {
  position: relative;
  display: block;
}

.picks__photo {
  aspect-ratio: 5 / 4;
  overflow: hidden;
  border-radius: 14px;
  background: var(--color-sand);
}

.picks__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.5s, transform 1.2s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.picks__photo img.is-swapping {
  opacity: 0;
  transform: scale(1.06);
}

.picks__num {
  position: absolute;
  left: -0.08em;
  bottom: -0.34em;
  margin: 0;
  font: 900 clamp(6rem, 15vw, 13rem) / 1 var(--font-kanit);
  letter-spacing: -0.02em;
  color: var(--color-paper);
  paint-order: stroke fill;
  -webkit-text-stroke: 2px var(--color-brand-deep);
  pointer-events: none;
}

.picks__list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid rgba(27, 18, 13, 0.16);
}

.pick {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.9rem;
  border-top: 1px solid rgba(27, 18, 13, 0.16);
  transition: padding 0.35s, opacity 0.35s, background 0.35s;
}

.pick--on {
  padding-left: 1.3rem;
  background: rgba(114, 70, 50, 0.08);
}

.picks__list:hover .pick:not(.pick--on) {
  opacity: 0.55;
}

.pick__main {
  display: grid;
  grid-template-columns: 2.4rem minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
  padding: 1.3rem 0;
  text-align: left;
  cursor: pointer;
}

.pick__main small {
  font: 800 12px/2.4 var(--font-kanit);
  letter-spacing: 0.16em;
  color: #6f645f;
}

.pick__text {
  display: block;
  min-width: 0;
}

.pick__title {
  display: block;
  margin-bottom: 0.3rem;
  font: 900 clamp(1.3rem, 2vw, 1.75rem) / 1.35 var(--font-serif);
  color: var(--color-ink);
  transition: color 0.3s;
}

.pick--on .pick__title {
  color: var(--color-brand-deep);
}

.pick__meta {
  display: block;
  overflow: hidden;
  font-size: 13px;
  color: #6f645f;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pick__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.6rem;
}

.pick__tags span {
  padding: 0.1rem 0.6rem;
  border: 1px solid rgba(60, 95, 117, 0.4);
  border-radius: 999px;
  font-size: 11px;
  color: var(--color-explore);
}

.pick__go {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(27, 18, 13, 0.25);
  border-radius: 50%;
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s;
  pointer-events: none;
}

.pick--on .pick__go {
  border-color: var(--color-brand-deep);
  background: var(--color-brand-deep);
  color: #fff;
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

.picks__nav {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.2rem;
  font: 800 13px/1 var(--font-kanit);
  letter-spacing: 0.16em;
  color: #6f645f;
}

.picks__nav span {
  margin-right: auto;
}

.picks__nav button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(27, 18, 13, 0.3);
  border-radius: 50%;
  color: var(--color-ink);
  cursor: pointer;
  transition: all 0.3s;
}

.picks__nav button:hover {
  border-color: var(--color-brand-deep);
  background: var(--color-brand-deep);
  color: #fff;
}

.pick__main:focus-visible,
.pick__go:focus-visible,
.picks__nav button:focus-visible,
.picks__feature:focus-visible {
  outline: 2px solid var(--color-explore-mid);
  outline-offset: 3px;
}

@media (max-width: 820px) {
  .picks__grid {
    grid-template-columns: 1fr;
    gap: 5.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .picks__photo img,
  .pick,
  .pick__go {
    transition: none;
  }
}
</style>
