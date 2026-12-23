<template>
  <Pagination
    v-if="pagination_object.total_pages > 0"
    :total="pagination_object.total_pages"
    :items-per-page="1"
    :page="pagination_object.current_page"
    :sibling-count="1"
    show-edges
    class="pb-8"
    @update:page="onChangePage"
  >
    <PaginationContent v-slot="{ items }">
      <PaginationPrevious>
        <ChevronLeft :size="16" />
      </PaginationPrevious>
      <template
        v-for="item in items"
        :key="item.type === 'page' ? item.value : 'ellipsis-' + item.index"
      >
        <PaginationItem
          v-if="item.type === 'page'"
          :value="item.value"
          :is-active="pagination_object.current_page === item.value"
        >
          {{ item.value }}
        </PaginationItem>
        <PaginationEllipsis v-else />
      </template>
      <PaginationNext>
        <ChevronRight :size="16" />
      </PaginationNext>
    </PaginationContent>
  </Pagination>
</template>

<script setup>
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';

const props = defineProps({
  pagination_object: Object,
});
const emit = defineEmits(['emit-change-page']);

function onChangePage(page) {
  emit('emit-change-page', page);
}
</script>
