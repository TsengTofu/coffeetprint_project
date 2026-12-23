<template>
  <div class="container mx-auto">
    <TransitionGroup name="fav" tag="div" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      <FavoriteCardComponent
        v-for="(cafe, key) in final_cafe_list"
        :key="cafe.id"
        :cafe="cafe"
        :index="key"
      />
    </TransitionGroup>
  </div>
</template>

<script>
import FavoriteCardComponent from './FavoriteCard.vue';

export default {
  name: 'FavoriteCardListComponent',
  props: {
    final_cafe_list: Array,
  },
  components: {
    FavoriteCardComponent,
  },
};
</script>

<style scoped>
.fav-move,
.fav-enter-active,
.fav-leave-active {
  transition: all 0.3s ease;
}
.fav-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.95);
}
.fav-leave-to {
  opacity: 0;
  transform: scale(0.85);
}
</style>
