<template>
  <div>
    <PostListComponent />
  </div>
</template>
<script>
import PostListComponent from '../../../components/Admin/Post/PostList.vue';

export default {
  name: 'AdminPosts',
  props: {},
  components: {
    PostListComponent,
  },
  data() {
    return {};
  },
  methods: {},
  mounted() {
    // 看是不是要在這裡先拿資料
  },
};
</script>
