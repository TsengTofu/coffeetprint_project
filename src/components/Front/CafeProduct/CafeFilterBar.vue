<template>
  <div class="w-full px-4">
    <!-- Skeleton loading（桌面/平板） -->
    <div v-if="loading" class="bg-white rounded-2xl shadow-md px-4 py-3 items-center gap-3 animate-pulse hidden md:flex md:ml-auto md:max-w-[640px]">
      <div class="h-9 flex-1 rounded-lg bg-surface-flat" />
      <div class="h-9 w-[110px] rounded-lg bg-surface-flat" />
      <div class="h-9 w-20 rounded-lg bg-surface-flat" />
      <div class="h-9 w-20 rounded-lg bg-surface-flat" />
      <div class="h-9 w-20 rounded-lg bg-surface-flat" />
      <div class="h-9 w-24 rounded-lg bg-surface-flat" />
    </div>
    <!-- 快速篩選藥丸列（桌面/平板） -->
    <div v-else class="bg-white rounded-2xl shadow-md px-4 py-3 hidden md:flex flex-wrap items-center gap-3 md:ml-auto md:max-w-[640px]">
      <!-- 搜尋文字 -->
      <!-- TODO: 目前即時過濾（每次輸入都觸發），串接 API 後改為 debounce 或 Enter 確認 -->
      <div class="relative flex-1 min-w-[160px]">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-warm pointer-events-none" :size="16" />
        <Input
          v-model="filters.keyword"
          placeholder="搜尋咖啡廳..."
          class="pl-9"
        />
      </div>

      <div class="h-6 w-px bg-border-muted hidden sm:block" />

      <!-- 地區多選 inline dropdown -->
      <div class="relative" ref="districtPickerRef">
        <button
          type="button"
          class="flex items-center gap-1 h-9 px-3 rounded-md border border-input bg-transparent text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground w-[150px]"
          @click="districtDropdownOpen = !districtDropdownOpen"
        >
          <span v-if="filters.districts.length === 0" class="text-muted-foreground flex-1 text-left whitespace-nowrap">選擇地區</span>
          <span v-else class="flex flex-wrap gap-1 flex-1 overflow-hidden">
            <span
              v-for="d in filters.districts"
              :key="d"
              class="inline-flex items-center gap-0.5 bg-brand-light text-brand text-xs px-1.5 py-0.5 rounded whitespace-nowrap"
            >
              {{ d }}
              <button
                type="button"
                class="cursor-pointer hover:opacity-70"
                @click.stop="removeDistrict(d)"
              >
                <X :size="10" class="pointer-events-none" />
              </button>
            </span>
          </span>
          <ChevronDown :size="14" class="text-muted-foreground flex-shrink-0 ml-auto" />
        </button>

        <div
          v-show="districtDropdownOpen"
          class="absolute top-full left-0 mt-1 w-[200px] bg-white rounded-lg border border-border shadow-lg z-[400] max-h-[240px] overflow-y-auto py-1"
        >
          <label
            v-for="d in DISTRICTS"
            :key="d"
            class="flex items-center gap-2 px-3 py-1.5 cursor-pointer hover:bg-accent"
          >
            <Checkbox
              :model-value="filters.districts.includes(d)"
              @update:model-value="toggleDistrict(d)"
            />
            <span class="text-sm select-none">{{ d }}</span>
          </label>
        </div>
      </div>

      <div class="h-6 w-px bg-border-muted hidden sm:block" />

      <!-- 是否營業中 -->
      <label class="flex items-center gap-2 cursor-pointer select-none">
        <Switch v-model="filters.isOpen" />
        <span class="text-sm text-muted-warm whitespace-nowrap">營業中</span>
      </label>

      <!-- 不限時 -->
      <label class="flex items-center gap-2 cursor-pointer select-none">
        <Switch v-model="filters.noTimeLimit" />
        <span class="text-sm text-muted-warm whitespace-nowrap">不限時</span>
      </label>

      <!-- 有插座 -->
      <label class="flex items-center gap-2 cursor-pointer select-none">
        <Switch v-model="filters.hasOutlet" />
        <span class="text-sm text-muted-warm whitespace-nowrap">有插座</span>
      </label>

      <div class="flex-1 hidden sm:block" />

      <!-- 進階篩選按鈕 -->
      <Button
        variant="outline"
        class="gap-2 border-brand text-brand hover:bg-brand-light whitespace-nowrap"
        @click="drawerOpen = true"
      >
        <SlidersHorizontal :size="16" />
        進階篩選
        <Badge
          v-if="advancedCount > 0"
          class="bg-brand text-white text-xs px-1.5 min-w-5 h-5 rounded-full flex items-center justify-center"
        >
          {{ advancedCount }}
        </Badge>
      </Button>

      <!-- 清除全部 -->
      <Button
        v-if="hasAnyFilter"
        variant="ghost"
        size="sm"
        class="text-muted-warm hover:text-brand"
        @click="resetAll"
      >
        清除
      </Button>
    </div>

    <!-- Mask (teleport to body to escape parent stacking context) -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="drawerOpen"
          class="fixed inset-0 bg-black/50 z-[200]"
          @click="drawerOpen = false"
        />
      </Transition>

      <!-- 左側抽屜 -->
      <Transition name="slide-left">
        <div
          v-if="drawerOpen"
          class="fixed top-0 left-0 h-full w-full sm:w-[400px] bg-white z-[300] flex flex-col shadow-xl"
        >
        <!-- Header -->
        <div class="flex items-center justify-between px-6 py-4 border-b flex-shrink-0">
          <h5 class="m-0 font-bold text-base flex items-center gap-2">
            <SlidersHorizontal :size="18" class="text-brand" />
            進階篩選
          </h5>
          <button
            type="button"
            class="p-1 hover:opacity-70 cursor-pointer"
            aria-label="關閉篩選"
            @click.stop="drawerOpen = false"
          >
            <X :size="18" class="pointer-events-none" />
          </button>
        </div>

        <!-- Scrollable body -->
        <div class="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <!-- 搜尋文字 -->
          <section>
            <p class="text-sm font-semibold mb-2 text-foreground">搜尋文字</p>
            <div class="relative">
              <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-warm pointer-events-none" :size="16" />
              <Input v-model="filters.keyword" placeholder="咖啡廳名稱、地點..." class="pl-9" />
            </div>
          </section>

          <!-- 營業狀態（手機版沒有快速篩選列，改由此處提供） -->
          <section>
            <p class="text-sm font-semibold mb-3 text-foreground">營業狀態</p>
            <div class="flex flex-col gap-3">
              <label class="flex items-center gap-2 cursor-pointer select-none">
                <Switch v-model="filters.isOpen" />
                <span class="text-sm text-muted-warm">營業中</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer select-none">
                <Switch v-model="filters.noTimeLimit" />
                <span class="text-sm text-muted-warm">不限時</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer select-none">
                <Switch v-model="filters.hasOutlet" />
                <span class="text-sm text-muted-warm">有插座</span>
              </label>
            </div>
          </section>

          <!-- 地區（抽屜內多選） -->
          <section>
            <p class="text-sm font-semibold mb-3 text-foreground">地區</p>
            <div class="grid grid-cols-2 gap-y-2 gap-x-4">
              <label
                v-for="d in DISTRICTS"
                :key="d"
                class="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  :model-value="filters.districts.includes(d)"
                  @update:model-value="toggleDistrict(d)"
                />
                <span class="text-sm select-none">{{ d }}</span>
              </label>
            </div>
          </section>

          <!-- 營業時段 -->
          <section>
            <p class="text-sm font-semibold mb-2 text-foreground">營業時段</p>
            <Select v-model="filters.openHours">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="選擇時段" />
              </SelectTrigger>
              <SelectContent class="z-[400]">
                <SelectItem value="all">全部時段</SelectItem>
                <SelectItem value="morning">早上（8:00–12:00）</SelectItem>
                <SelectItem value="afternoon">下午（12:00–18:00）</SelectItem>
                <SelectItem value="evening">晚上（18:00–22:00）</SelectItem>
                <SelectItem value="late">深夜（22:00 後）</SelectItem>
              </SelectContent>
            </Select>
          </section>

          <!-- 訂位方式 -->
          <section>
            <p class="text-sm font-semibold mb-2 text-foreground">訂位方式</p>
            <Tabs :model-value="filters.bookingType" @update:model-value="filters.bookingType = $event">
              <TabsList class="w-full">
                <TabsTrigger class="flex-1" value="all">不限</TabsTrigger>
                <TabsTrigger class="flex-1" value="online">網路訂位</TabsTrigger>
                <TabsTrigger class="flex-1" value="phone">電話訂位</TabsTrigger>
              </TabsList>
            </Tabs>
          </section>

          <!-- 食物種類 -->
          <section>
            <p class="text-sm font-semibold mb-3 text-foreground">食物種類</p>
            <div class="grid grid-cols-2 gap-y-3 gap-x-4">
              <label
                v-for="type in FOOD_TYPES"
                :key="type.value"
                class="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  :id="'food_' + type.value"
                  :model-value="filters.foodTypes.includes(type.value)"
                  @update:model-value="toggleFoodType(type.value)"
                />
                <span class="text-sm select-none">{{ type.label }}</span>
              </label>
            </div>
          </section>

          <!-- 價格區間 -->
          <section>
            <p class="text-sm font-semibold mb-2 text-foreground">價格區間</p>
            <Select v-model="filters.priceRange">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="選擇價格" />
              </SelectTrigger>
              <SelectContent class="z-[400]">
                <SelectItem value="all">不限</SelectItem>
                <SelectItem value="0-200">$200 以下</SelectItem>
                <SelectItem value="200-500">$200–$500</SelectItem>
                <SelectItem value="500-1000">$500–$1,000</SelectItem>
                <SelectItem value="1000+">$1,000 以上</SelectItem>
              </SelectContent>
            </Select>
          </section>

          <!-- 剩餘張數 -->
          <section>
            <p class="text-sm font-semibold mb-2 text-foreground">剩餘張數</p>
            <Select v-model="filters.remainingSeats">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="選擇張數" />
              </SelectTrigger>
              <SelectContent class="z-[400]">
                <SelectItem value="all">不限</SelectItem>
                <SelectItem value="1">1 張以上</SelectItem>
                <SelectItem value="5">5 張以上</SelectItem>
                <SelectItem value="10">10 張以上</SelectItem>
              </SelectContent>
            </Select>
          </section>

          <!-- 最低星星數 -->
          <section>
            <p class="text-sm font-semibold mb-3 text-foreground">最低星星數</p>
            <div class="flex gap-2 flex-wrap">
              <button
                v-for="s in 5"
                :key="s"
                type="button"
                class="flex items-center gap-1 px-3 py-1.5 rounded-full border text-sm transition-colors cursor-pointer"
                :class="filters.minRating === s
                  ? 'bg-brand text-white border-brand'
                  : 'border-border-muted text-muted-warm hover:border-brand hover:text-brand'"
                @click="filters.minRating = filters.minRating === s ? null : s"
              >
                <Star :size="12" fill="currentColor" class="text-yellow-400" />
                {{ s }}+
              </button>
            </div>
          </section>

          <!-- 最低評論數 -->
          <section>
            <p class="text-sm font-semibold mb-2 text-foreground">最低評論數</p>
            <Select v-model="filters.minReviews">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="選擇評論數" />
              </SelectTrigger>
              <SelectContent class="z-[400]">
                <SelectItem value="all">不限</SelectItem>
                <SelectItem value="10">10 則以上</SelectItem>
                <SelectItem value="50">50 則以上</SelectItem>
                <SelectItem value="100">100 則以上</SelectItem>
              </SelectContent>
            </Select>
          </section>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t flex-shrink-0 flex gap-2">
          <Button variant="outline" class="flex-1" @click="resetAll">清除全部</Button>
          <Button class="flex-1 bg-brand text-white hover:bg-hover-brand" @click="drawerOpen = false">套用篩選</Button>
        </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { Search, SlidersHorizontal, Star, X, ChevronDown } from 'lucide-vue-next';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Switch } from '@/components/ui/Switch';
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/Select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Checkbox } from '@/components/ui/Checkbox';
import { emitter } from '@/emitter';

const props = defineProps({
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(['update:filters']);

const DISTRICTS = ['台北', '新北', '桃園', '新竹', '苗栗', '台中', '彰化', '南投', '雲林', '嘉義', '台南', '高雄', '屏東', '宜蘭', '花蓮', '台東'];

const FOOD_TYPES = [
  { value: '咖啡', label: '咖啡' },
  { value: '茶飲', label: '茶飲' },
  { value: '餐廳', label: '正餐' },
  { value: '甜點', label: '甜點' },
  { value: '早午餐', label: '早午餐' },
  { value: '素食', label: '素食' },
];

const drawerOpen = ref(false);
const districtDropdownOpen = ref(false);
const districtPickerRef = ref(null);

function defaultFilters() {
  return {
    keyword: '',
    districts: [],
    isOpen: false,
    noTimeLimit: false,
    hasOutlet: false,
    openHours: 'all',
    bookingType: 'all',
    foodTypes: [],
    priceRange: 'all',
    remainingSeats: 'all',
    minRating: null,
    minReviews: 'all',
  };
}

const filters = ref(defaultFilters());

function toggleDistrict(d) {
  const idx = filters.value.districts.indexOf(d);
  if (idx === -1) {
    filters.value.districts.push(d);
  } else {
    filters.value.districts.splice(idx, 1);
  }
}

function removeDistrict(d) {
  const idx = filters.value.districts.indexOf(d);
  if (idx !== -1) filters.value.districts.splice(idx, 1);
}

function toggleFoodType(value) {
  const idx = filters.value.foodTypes.indexOf(value);
  if (idx === -1) {
    filters.value.foodTypes.push(value);
  } else {
    filters.value.foodTypes.splice(idx, 1);
  }
}

const advancedCount = computed(() => {
  const f = filters.value;
  return [
    f.hasOutlet,
    f.openHours !== 'all',
    f.bookingType !== 'all',
    f.foodTypes.length > 0,
    f.priceRange !== 'all',
    f.remainingSeats !== 'all',
    f.minRating,
    f.minReviews !== 'all',
  ].filter(Boolean).length;
});

const hasAnyFilter = computed(() => {
  const f = filters.value;
  return (
    !!f.keyword || f.districts.length > 0 || f.isOpen || f.noTimeLimit ||
    f.hasOutlet || f.openHours !== 'all' || f.bookingType !== 'all' ||
    f.foodTypes.length > 0 || f.priceRange !== 'all' || f.remainingSeats !== 'all' ||
    !!f.minRating || f.minReviews !== 'all'
  );
});

function resetAll() {
  filters.value = defaultFilters();
}

function handleClickOutside(e) {
  if (districtDropdownOpen.value && districtPickerRef.value && !districtPickerRef.value.contains(e.target)) {
    districtDropdownOpen.value = false;
  }
}

function openDrawer() {
  drawerOpen.value = true;
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  emitter.on('openProductFilter', openDrawer);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  emitter.off('openProductFilter', openDrawer);
});

watch(filters, (val) => {
  emit('update:filters', { ...val, foodTypes: [...val.foodTypes], districts: [...val.districts] });
}, { deep: true, immediate: true });
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-left-enter-active, .slide-left-leave-active { transition: transform 0.3s ease; }
.slide-left-enter-from, .slide-left-leave-to { transform: translateX(-100%); }
</style>
