import { defineStore } from 'pinia';
import { authService } from '@/services/authService';
import { adminSignin } from '@/services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLoggedIn: authService.isLoggedIn(),
    error: '',
    loading: false,
  }),
  actions: {
    async login(username: string, password: string): Promise<boolean> {
      this.error = '';
      this.loading = true;
      try {
        const { data } = await adminSignin({ username, password });
        if (data.success) {
          authService.setToken(data.token, data.expired);
          this.isLoggedIn = true;
          return true;
        }
        this.error = `<span>${data.message}！請檢查帳號或密碼，重新登入。<br>${data.error?.message ?? ''}</span>`;
        return false;
      } catch {
        this.error = '出了點錯誤，請稍後再嘗試，謝謝。';
        return false;
      } finally {
        this.loading = false;
      }
    },
    logout(): void {
      authService.clearToken();
      this.isLoggedIn = false;
    },
    checkAuth(): void {
      this.isLoggedIn = authService.isLoggedIn();
    },
  },
});
