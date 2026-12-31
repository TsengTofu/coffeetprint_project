<!-- 後台主要畫面，這邊會放後台固定會出現的東西 -->
<template>
  <AdminNavComponent
    @sign-out="signOut"
  />
  <main class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4 md:px-6">
      <router-view></router-view>
    </div>
  </main>
  <FooterComponent/>
</template>

<script>
import { toast } from 'vue-sonner';
// 引入後台共用的 Navbar
import AdminNavComponent from '../../components/Admin/AdminNav.vue';
import FooterComponent from '../../components/Core/Layout/Footer.vue';
import { checkAuth, logout } from '../../services/api';
import { authService } from '../../services/authService';

export default {
  name: 'Dashboard',
  components: {
    AdminNavComponent,
    FooterComponent,
  },
  data() {
    return {};
  },
  methods: {
    verifyToken() {
      checkAuth()
        .then((response) => {
          if (!response.data.success) {
            authService.clearToken();
            this.$router.push('/login');
          }
        })
        .catch(() => {
          authService.clearToken();
          this.$router.push('/login');
        });
    },
    signOut() {
      logout()
        .then((response) => {
          if (response.data.success) {
            authService.clearToken();
            this.$router.push('/login');
          }
        })
        .catch(() => {
          toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
        });
    },
  },
  mounted() {
    this.verifyToken();
  },
};
</script>
