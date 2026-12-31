<template>
  <section class="cities">
    <WaveDivider color="#724632" />
    <div class="home-wrap">
      <SectionLabel num="02" zh="依城市探索" en="City explore" />

      <ul ref="listRef" class="cities__list">
        <li ref="photoRef" class="cities__photo" aria-hidden="true" :style="{ transform: photoTransform }">
          <img v-for="(city, i) in cities" :key="city.nameEn" :class="{ 'is-on': i === index }" :src="city.image" alt="" />
        </li>
        <li v-for="(city, i) in cities" :key="city.nameEn" class="cities__row" data-aos="fade-up">
          <button
            type="button"
            class="city"
            :class="{ 'city--on': i === index }"
            :aria-pressed="i === index"
            @mouseenter="select(i)"
            @focus="select(i)"
            @click="select(i)"
          >
            <small>{{ String(i + 1).padStart(2, '0') }}</small>
            <strong>{{ city.nameEn }}</strong>
            <span>{{ city.nameCh }}</span>
          </button>
        </li>
      </ul>

      <p class="cities__desc" aria-live="polite">{{ cities[index].desc }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import taipeiImg from '@/assets/images/city/taipei.png';
import cafeDefaultImg from '@/assets/images/cafe_default/cafe_default.jpg';
import SectionLabel from '../SectionLabel.vue';
import WaveDivider from '../WaveDivider.vue';

const cities = [
  {
    nameEn: 'Taipei',
    nameCh: '台北',
    desc: '台北是一座迷人的城市，在這擁擠的大街小巷裡\n每個陌生人都能在其中，找到屬於自己的角落\n沈浸在自己的世界裡',
    image: taipeiImg,
  },
  {
    nameEn: 'Taoyuan',
    nameCh: '桃園',
    desc: '桃園承載著城市的節奏與鄉間的氣息\n這裡的咖啡廳藏身巷弄，等你來發掘',
    image: cafeDefaultImg,
  },
  {
    nameEn: 'Taichung',
    nameCh: '台中',
    desc: '台中以藝術與美食聞名，咖啡館文化蓬勃\n每一杯都是生活的縮影',
    image: cafeDefaultImg,
  },
  {
    nameEn: 'New Taipei',
    nameCh: '新北',
    desc: '新北環抱台北，山海之間散落著\n無數個值得停留的角落',
    image: cafeDefaultImg,
  },
];

const index = ref(0);
const listRef = ref(null);
const photoRef = ref(null);
const photoTransform = ref('none');

// 桌機：照片在右邊自己的一欄，跟著選中的那一行上下滑動，但不超出清單
function placePhoto() {
  const list = listRef.value;
  const photo = photoRef.value;
  if (!list || !photo || !window.matchMedia('(min-width: 821px)').matches) {
    photoTransform.value = 'none';
    return;
  }
  const row = list.querySelectorAll('.cities__row')[index.value];
  if (!row) return;
  const wanted = row.offsetTop + row.offsetHeight / 2 - photo.offsetHeight / 2;
  const y = Math.max(0, Math.min(wanted, list.offsetHeight - photo.offsetHeight - 8));
  photoTransform.value = `translateY(${y}px)`;
}

function select(i) {
  index.value = i;
  placePhoto();
}

onMounted(() => {
  nextTick(placePhoto);
  window.addEventListener('resize', placePhoto);
  window.addEventListener('load', placePhoto);
});

onUnmounted(() => {
  window.removeEventListener('resize', placePhoto);
  window.removeEventListener('load', placePhoto);
});
</script>

<style scoped>
.cities {
  --photo-w: clamp(170px, 19vw, 270px);
  position: relative;
  padding: clamp(3rem, 5vw, 4.5rem) 0 clamp(6rem, 12vw, 11rem);
  background: var(--color-brand-deep);
  color: var(--color-paper);
}

.cities__list {
  position: relative;
  margin: clamp(1.5rem, 3vw, 2.5rem) 0 0;
  padding: 0 calc(var(--photo-w) + clamp(2rem, 4vw, 4rem)) 0 0;
  list-style: none;
}

.cities__row {
  border-bottom: 1px solid rgba(251, 249, 246, 0.22);
}

.cities__photo {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  width: var(--photo-w);
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 999px 999px 14px 14px;
  pointer-events: none;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cities__photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.45s;
}

.cities__photo img.is-on {
  opacity: 1;
}

.city {
  display: flex;
  align-items: baseline;
  gap: clamp(1rem, 3vw, 2.5rem);
  width: 100%;
  padding: 0.1em 0;
  text-align: left;
  cursor: pointer;
}

.city small {
  width: 2.5rem;
  font: 800 12px/1 var(--font-kanit);
  letter-spacing: 0.18em;
  opacity: 0.75;
}

.city strong {
  font: 900 clamp(2.6rem, 7.4vw, 6.4rem) / 1.12 var(--font-kanit);
  letter-spacing: -0.01em;
  flex-shrink: 0;
  padding-right: 0.06em;
  text-transform: uppercase;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(251, 249, 246, 0.7);
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.city span {
  margin-left: auto;
  font-size: 13px;
  letter-spacing: 0.12em;
  opacity: 0.85;
}

/* 選中的城市：米白到焦糖色的漸層字 */
.city--on strong {
  -webkit-text-stroke: 0 transparent;
  background: linear-gradient(90deg, #fbf9f6 20%, #f0be8c);
  -webkit-background-clip: text;
  background-clip: text;
  transform: translateX(clamp(0.5rem, 2vw, 2rem));
}

.city:focus-visible {
  outline: 2px solid var(--color-paper);
  outline-offset: 3px;
}

.cities__desc {
  max-width: 30em;
  min-height: 5.4em;
  margin: 1.5rem 0 0;
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-line;
  color: rgba(251, 249, 246, 0.85);
}

@media (max-width: 820px) {
  .cities__list {
    padding-right: 0;
  }

  .cities__photo {
    position: relative;
    width: 44vw;
    margin: 0 0 1.5rem auto;
  }

  .city strong {
    font-size: clamp(2.6rem, 9.4vw, 4.5rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cities__photo,
  .cities__photo img,
  .city strong {
    transition: none;
  }
}
</style>
