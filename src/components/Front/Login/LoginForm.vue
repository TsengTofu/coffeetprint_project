<template>
  <div class="max-w-[800px] mx-auto h-screen flex flex-col items-center justify-center">
    <div
      class="flex flex-col md:flex-row w-full min-h-[400px] bg-surface-subtle rounded-2xl text-lg font-normal shadow-[2px_4px_10px_rgba(76,68,58,0.05)] overflow-hidden"
    >
      <div class="w-full md:w-1/2 h-48 md:h-[400px] block overflow-hidden relative p-0">
        <div
          class="peer block w-full h-full bg-[url('@/assets/images/login_bg.jpg')] bg-cover transition-all duration-500 relative hover:scale-105 after:content-[''] after:block after:bg-brand-dark after:opacity-0 after:w-full after:h-full after:transition-all after:duration-500 after:absolute after:inset-0 hover:after:opacity-50"
        ></div>
        <div
          class="flex flex-col items-start absolute z-[100] text-[2.5rem] py-4 px-[45px] font-black top-6 text-white m-0 opacity-0 -translate-x-[100px] transition-all duration-500 peer-hover:translate-x-0 peer-hover:opacity-100"
        >
          <p class="m-0 mb-2">WELCOME!</p>
          <span class="text-[1.2rem]">
            Please Login <ChevronsRight :size="20" />
          </span>
        </div>
      </div>
      <form class="w-full md:w-1/2 pt-8 px-8 box-border" @submit.prevent="loginSystem">
        <!-- @submit 同時可以兼顧 @keyup.enter + 按鈕點擊 -->
        <ul class="flex flex-col w-full p-0 m-0">
          <li class="w-full flex flex-col-reverse mb-4">
            <input
              id="email_account"
              type="email"
              placeholder="請輸入帳號"
              v-model="userEmailAccount"
              class="peer border border-[#ddd] rounded-lg py-2 px-4 text-lg transition-all duration-500 text-brand-dark focus:outline-none focus:border-[#cabaa7] focus:bg-[#f5f1ed]"
            />
            <label
              for="email_account"
              class="mb-2 flex items-center font-medium text-base transition-all duration-500 peer-focus:text-[#ad9272]"
            >
              <UserCircle :size="20" />帳號
              <p class="text-[#c38536] text-xs font-bold text-left leading-4 my-4"></p>
            </label>
          </li>
          <li class="w-full flex flex-col-reverse mb-4">
            <input
              id="password_value"
              type="password"
              placeholder="請輸入密碼"
              v-model="userPassword"
              class="peer border border-[#ddd] rounded-lg py-2 px-4 text-lg transition-all duration-500 text-brand-dark focus:outline-none focus:border-[#cabaa7] focus:bg-[#f5f1ed]"
            />
            <label
              for="password_value"
              class="mb-2 flex items-center font-medium text-base transition-all duration-500 peer-focus:text-[#ad9272]"
            >
              <Lock :size="20" /> 密碼
            </label>
          </li>
          <li class="w-full flex flex-row items-center mb-4">
              <label
                for="remember_me"
                class="m-0 block relative pl-8 cursor-pointer select-none leading-[22px] text-brand-dark"
              >記住我的帳號
                <input
                  id="remember_me"
                  type="checkbox"
                  class="peer mr-2 absolute opacity-0 cursor-pointer h-full w-full left-0 top-0"
                />
                <span
                  class="absolute top-0 left-0 h-[22px] w-[22px] bg-[#eee] rounded peer-checked:bg-hover-brand after:content-[''] after:absolute after:hidden after:left-2 after:top-1 after:w-[7px] after:h-[11px] after:border-white after:border-t-0 after:border-r-[3px] after:border-b-[3px] after:border-l-0 after:border-solid after:rotate-45 peer-checked:after:block"
                ></span>
              </label>
          </li>
        </ul>
        <button
          class="bg-brand-dark border-none rounded-lg text-white w-full text-xl font-bold py-[15px] cursor-pointer hover:bg-hover-brand"
          type="button"
          @click="loginSystem"
        >
          登入
        </button>
        <p class="text-[#c38536] text-xs font-bold text-left leading-4 my-4" v-html="authStore.error"></p>
      </form>
    </div>
    <p class="m-4 text-brand-dark text-sm font-normal">© 2021~∞ - 六角學院 - Tofu Tseng</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronsRight, UserCircle, Lock } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const userEmailAccount = ref('');
const userPassword = ref('');

async function loginSystem() {
  if (!userEmailAccount.value || !userPassword.value) return;
  const success = await authStore.login(userEmailAccount.value, userPassword.value);
  if (success) {
    router.push('/admin');
  }
}
</script>
