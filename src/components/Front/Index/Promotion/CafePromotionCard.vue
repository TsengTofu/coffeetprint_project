<template>
  <!-- Desktop -->
  <div class="hidden sm:flex gap-8 min-h-[290px]">
    <!-- Left: Photo -->
    <div class="w-1/2 lg:w-[58%] shrink-0">
      <div
        class="w-full h-full min-h-[290px] rounded-md bg-cover bg-center"
        :style="{ backgroundImage: 'url(' + bgUrl + ')' }"
      ></div>
    </div>

    <!-- Right: Content -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Number + Tags row -->
      <div class="flex items-end gap-3 mb-3">
        <span
          class="promo-number relative z-[1] lg:-ml-[4.25rem] text-[3.5rem] lg:text-[5.5rem] font-black leading-[0.8] text-explore-mid select-none shrink-0"
          style="font-family: var(--font-kanit)"
          >#{{ index + 1 }}</span
        >

        <div class="flex flex-col gap-2 pb-0.5">
          <!-- Category badge tags -->
          <div v-if="categoryTags.length" class="flex flex-wrap gap-2">
            <Badge
              v-for="(item, key) in categoryTags"
              :key="'cat_' + key"
              class="bg-explore-mid text-white border-0 px-2.5 py-0.5 text-[11px] font-medium tracking-wide rounded-full"
              >#{{ item }}</Badge
            >
          </div>
          <!-- Type tags with icon -->
          <div
            v-for="(item, key) in typeTags"
            :key="'type_' + key"
            class="flex items-center gap-1.5 text-[#4F7A92] font-semibold text-sm"
          >
            <PawPrint v-if="getKeyword(item) === 'pets'" :size="16" />
            <Coffee v-if="getKeyword(item) === 'coffee'" :size="16" />
            <Briefcase v-if="getKeyword(item) === 'work'" :size="16" />
            <Music v-if="getKeyword(item) === 'music'" :size="16" />
            <Utensils v-if="getKeyword(item) === 'food'" :size="16" />
            <TagIcon v-if="getKeyword(item) === 'other'" :size="16" />
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
      <!-- Title -->
      <h3 class="text-[1.375rem] font-black text-explore leading-snug mb-3" v-html="post_data.title"></h3>

      <!-- Author + Description -->
      <div class="flex gap-3 mb-4 flex-1">
        <div class="text-center w-14 shrink-0">
          <div
            class="rounded-full overflow-hidden ring-2 ring-sand mb-1 w-10 h-10 mx-auto"
          >
            <img v-if="post_data.avatar" :src="post_data.avatar" class="w-full h-full object-cover" alt="評論者大頭貼" />
          </div>
          <span class="text-xs text-[#5B5450]">{{ post_data.author }}</span>
        </div>
        <p class="leading-6 text-[13px] text-[#4B423E]" v-html="post_data.description"></p>
      </div>

      <!-- Bottom info box -->
      <div class="border-t border-[#E4DCD2] pt-4 flex items-center justify-between gap-4">
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="text-[15px] font-black text-explore">{{ post_data.cafe_name }}</span>
            <span class="text-sm font-bold text-explore">{{ post_data.area }}</span>
            <span class="text-xs bg-explore-mid text-white rounded-full px-2 py-0.5">{{
              post_data.nearby
            }}</span>
          </div>
          <p class="text-[13px] text-explore">{{ post_data.suggestion }}</p>
        </div>
        <button
          class="bg-[#4F7A92] text-white rounded-full w-14 h-14 font-kanit font-black text-xs flex items-center justify-center text-center leading-tight shrink-0 hover:bg-[#3C5F75] transition-colors"
          :aria-label="'Read More：' + post_data.title"
          @click="$router.push('/post/detail/' + post_data.id)"
        >
          Read<br />More
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile -->
  <div class="flex flex-col gap-4 sm:hidden">
    <div
      class="w-full h-[200px] rounded-lg bg-cover bg-center"
      :style="{ backgroundImage: 'url(' + bgUrl + ')' }"
    ></div>
    <div>
      <div class="flex items-end gap-3 mb-3">
        <span
          class="promo-number promo-number--card relative z-[1] -mt-10 text-[4rem] font-black leading-[0.8] text-explore-mid select-none shrink-0"
          style="font-family: var(--font-kanit)"
          >#{{ index + 1 }}</span
        >
        <div class="flex flex-col gap-1 pb-0.5">
          <div v-if="categoryTags.length" class="flex flex-wrap gap-1">
            <Badge
              v-for="(item, key) in categoryTags"
              :key="'cat_' + key"
              class="bg-explore-mid text-white border-0 px-2 py-0.5 text-xs rounded-full"
              >#{{ item }}</Badge
            >
          </div>
          <div
            v-for="(item, key) in typeTags"
            :key="'type_' + key"
            class="flex items-center gap-1 text-[#4F7A92] font-semibold text-xs"
          >
            <PawPrint v-if="getKeyword(item) === 'pets'" :size="14" />
            <Coffee v-else-if="getKeyword(item) === 'coffee'" :size="14" />
            <Briefcase v-else-if="getKeyword(item) === 'work'" :size="14" />
            <Music v-else-if="getKeyword(item) === 'music'" :size="14" />
            <Utensils v-else-if="getKeyword(item) === 'food'" :size="14" />
            <TagIcon v-else :size="14" />
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
      <h3 class="text-xl font-black text-explore mb-3" v-html="post_data.title"></h3>
      <button
        class="bg-[#4F7A92] text-white rounded-full px-6 py-2 font-bold text-sm hover:bg-[#3C5F75] transition-colors"
        :aria-label="'Read More：' + post_data.title"
        @click="$router.push('/post/detail/' + post_data.id)"
      >
        Read More
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { PawPrint, Coffee, Briefcase, Music, Utensils, Tag as TagIcon } from "lucide-vue-next";
import { Badge } from "@/components/ui/Badge";
import cafeDefaultImg from "@/assets/images/cafe_default/cafe_default.jpg";

const props = defineProps({
  post_data: Object,
  index: { type: Number, default: 0 },
});

const bgUrl = ref("");

watch(
  () => props.post_data.imageUrl,
  (url) => {
    if (!url) {
      bgUrl.value = cafeDefaultImg;
      return;
    }
    const img = new Image();
    img.onload = () => {
      bgUrl.value = url;
    };
    img.onerror = () => {
      bgUrl.value = cafeDefaultImg;
    };
    img.src = url;
  },
  { immediate: true },
);

// Tags starting with a Latin word followed by a space are "type tags" (e.g. "pets 寵物咖啡廳")
const categoryTags = computed(() =>
  (props.post_data.tag || []).filter((t) => !/^[a-zA-Z]+\s/.test(t)),
);
const typeTags = computed(() => (props.post_data.tag || []).filter((t) => /^[a-zA-Z]+\s/.test(t)));

function getKeyword(tagStr) {
  return tagStr.split(/\s/)[0].toLowerCase();
}
</script>

<style scoped>
/* 編號壓在照片邊上：用底色描邊，像貼紙一樣從照片浮出來 */
.promo-number {
  paint-order: stroke fill;
  -webkit-text-stroke: 7px var(--color-bg-surface);
}

/* 手機版編號在白色卡片上 */
.promo-number--card {
  -webkit-text-stroke-color: var(--color-paper);
}
</style>
