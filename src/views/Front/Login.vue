<!-- 處理 cookie 會碰到的參考：https://developer.mozilla.org/zh-CN/docs/Web/API/Document/cookie -->
<template>
  <div>
    <LoginFormComponent />
  </div>
</template>

<script>
import LoginFormComponent from '../../components/Front/Login/LoginForm.vue';
import { authService } from '../../services/authService';

export default {
  name: 'Login',
  props: {},
  components: {
    LoginFormComponent,
  },
  data() {
    return {};
  },
  mounted() {
    if (authService.isLoggedIn()) {
      this.$router.push('/admin');
    }
  },
};
</script>
