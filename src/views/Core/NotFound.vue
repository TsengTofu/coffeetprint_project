<template>
  <HeaderComponent />
  <div class="flex flex-col items-center py-12">
    <div
      class="bg-[url('../../assets/images/error-illustration/error-404.svg')] bg-cover bg-center w-full h-[600px]"
    ></div>
    <button
      type="button"
      class="mt-6 px-6 py-2 bg-brand-dark text-white rounded-lg hover:bg-brand transition-colors cursor-pointer"
      @click="router.push('/')"
    >
      回首頁
    </button>
  </div>
  <FooterComponent />
</template>

<script setup>
import { useRouter } from "vue-router";
import HeaderComponent from "../../components/Core/Layout/Header.vue";
import FooterComponent from "../../components/Core/Layout/Footer.vue";

const router = useRouter();
</script>
