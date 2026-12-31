<template>
  <!-- Desktop -->
  <div class="hidden sm:flex gap-6 min-h-[350px]">
    <!-- Left: Photo -->
    <div class="w-1/2 shrink-0">
      <div
        class="w-full h-full min-h-[310px] rounded-2xl bg-cover bg-center"
        :style="{ backgroundImage: 'url(' + bgUrl + ')' }"
      ></div>
    </div>

    <!-- Right: Content -->
    <div class="w-1/2 flex flex-col">
      <!-- Number + Tags row -->
      <div class="flex items-start gap-4 mb-2">
        <span
          class="text-[5rem] font-black leading-none text-[#4A6581] select-none shrink-0"
          style="font-family: var(--font-kanit)"
          >#{{ index + 1 }}</span
        >

        <div class="flex flex-col gap-2 pt-3">
          <!-- Category badge tags -->
          <div v-if="categoryTags.length" class="flex flex-wrap gap-2">
            <Badge
              v-for="(item, key) in categoryTags"
              :key="'cat_' + key"
              class="bg-[#DDD9D5] text-[#5B5450] border-0 px-3 py-1 text-xs font-medium rounded-full"
              >#{{ item }}</Badge
            >
          </div>
          <!-- Type tags with icon -->
          <div
            v-for="(item, key) in typeTags"
            :key="'type_' + key"
            class="flex items-center gap-1.5 text-[#4A6581] font-semibold text-sm"
          >
            <PawPrint v-if="getKeyword(item) === 'pets'" :size="16" />
            <Coffee v-if="getKeyword(item) === 'coffee'" :size="16" />
            <Briefcase v-if="getKeyword(item) === 'work'" :size="16" />
            <Music v-if="getKeyword(item) === 'music'" :size="16" />
            <Utensils v-if="getKeyword(item) === 'food'" :size="16" />
            <TagIcon v-if="getKeyword(item) === 'other'" :size="16" />
            <span>{{ item }}</span>
          </div>
          <!-- Title -->
          <h3 class="text-2xl font-bold leading-snug mb-4" v-html="post_data.title"></h3>
        </div>
      </div>

      <!-- Author + Description -->
      <div class="flex gap-4 mb-5 flex-1">
        <div class="text-center w-16 shrink-0">
          <div
            class="rounded-full overflow-hidden border-2 border-[#695F55] mb-1 w-14 h-14 mx-auto"
          >
            <img :src="post_data.avatar" class="w-full h-full object-cover" alt="評論者大頭貼" />
          </div>
          <span class="text-xs text-[#5B5450]">{{ post_data.author }}</span>
        </div>
        <p class="leading-loose text-sm text-[#5B5450]" v-html="post_data.description"></p>
      </div>

      <!-- Bottom info box -->
      <div class="bg-[#DDD9D5]/60 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="font-bold text-[#2D2D2D]">{{ post_data.cafe_name }}</span>
            <span class="text-sm text-[#5B5450]">{{ post_data.area }}</span>
            <span class="text-xs bg-[#C8C4BF] text-[#3D3A37] rounded-full px-2 py-0.5">{{
              post_data.nearby
            }}</span>
          </div>
          <p class="text-sm text-[#5B5450]">{{ post_data.suggestion }}</p>
        </div>
        <button
          class="bg-[#4A6581] text-white rounded-full w-16 h-16 font-bold text-sm flex items-center justify-center text-center leading-tight shrink-0 hover:bg-[#3a5269] transition-colors"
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
      class="w-full h-[200px] rounded-2xl bg-cover bg-center"
      :style="{ backgroundImage: 'url(' + bgUrl + ')' }"
    ></div>
    <div>
      <div class="flex items-start gap-3 mb-1">
        <span
          class="text-[3rem] font-black leading-none text-[#4A6581] shrink-0"
          style="font-family: var(--font-kanit)"
          >#{{ index + 1 }}</span
        >
        <div class="flex flex-col gap-1 pt-2">
          <div v-if="categoryTags.length" class="flex flex-wrap gap-1">
            <Badge
              v-for="(item, key) in categoryTags"
              :key="'cat_' + key"
              class="bg-[#DDD9D5] text-[#5B5450] border-0 px-2 py-0.5 text-xs rounded-full"
              >#{{ item }}</Badge
            >
          </div>
          <div
            v-for="(item, key) in typeTags"
            :key="'type_' + key"
            class="flex items-center gap-1 text-[#4A6581] font-semibold text-xs"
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
      <h3 class="text-xl font-bold mb-3" v-html="post_data.title"></h3>
      <button
        class="bg-[#4A6581] text-white rounded-full px-6 py-2 font-bold text-sm hover:bg-[#3a5269] transition-colors"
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
