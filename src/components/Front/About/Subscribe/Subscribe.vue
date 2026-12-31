<template>
  <div class="relative">
    <div
      class="flex items-center bg-[url('@/assets/images/subscribe_bg.jpg')] bg-cover [background-position:center_38%]"
      :class="overlap ? 'h-[380px] md:h-[380px]' : 'h-[400px]'"
    >
      <div class="absolute inset-0 bg-gradient-to-l from-black/60 via-black/25 to-transparent pointer-events-none" aria-hidden="true"></div>
      <div class="relative z-[1] w-full max-w-home mx-auto px-4">
      <div class="w-full max-w-[360px] ml-auto max-xs:max-w-none">
        <p class="m-0 mb-2 text-xs font-bold tracking-[0.2em] text-white/80">NEWSLETTER</p>
        <p class="text-white text-[1.75rem] leading-snug font-black tracking-wide mb-6 [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">想知道好吃的餐廳<br />就訂閱</p>
        <Form v-slot="{ errors }" ref="subscribe_form">
          <div class="flex items-center gap-3 mb-2 pb-2 border-b border-white/70 focus-within:border-white">
            <Field
              id="email"
              name="Email"
              type="email"
              class="flex-1 h-10 min-w-0 bg-transparent px-0 text-base text-white placeholder:text-white/70 outline-none"
              :class="{ 'text-red-200': errors['Email'] }"
              aria-label="E-mail"
              placeholder="coffeet.print@gmail.com"
              rules="email|required"
              v-model="subscribe_email"
            />
            <Button
              type="button"
              class="h-10 px-5 rounded-full text-sm font-bold bg-paper text-ink hover:bg-white border-none disabled:opacity-100 disabled:bg-white/25 disabled:text-white"
              :disabled="subscribe_email === '' || !!errors['Email']"
              @click="getSubscribe"
            >
              訂閱
            </Button>
          </div>
          <ErrorMessage name="Email" class="text-white text-sm block" />
        </Form>
      </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { toast } from 'vue-sonner';
import { Button } from '@/components/ui/Button';
import LocalStorageSupport from '@/Support/LocalStorageSupport';

defineProps({
  // 首頁：上方卡片會疊進照片，需要較高的版面
  overlap: { type: Boolean, default: false },
});

const subscribe_form = ref(null);
const subscribe_email = ref('');
const subscribe_email_list = ref(LocalStorageSupport('CoffeetPrintSubscribe').getItem() || []);

function getSubscribe() {
  if (subscribe_email_list.value.includes(subscribe_email.value)) {
    toast('已經加入訂閱，請輸入別的 E-mail');
  } else {
    subscribe_email_list.value.push(subscribe_email.value);
    LocalStorageSupport('CoffeetPrintSubscribe').saveItem(subscribe_email_list.value);
    toast('已成功加入訂閱！');
  }
  subscribe_email.value = '';
  subscribe_form.value?.resetForm();
}
</script>
