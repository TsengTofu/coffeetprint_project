<template>
  <div class="relative">
    <div
      class="flex items-center h-[400px] bg-[url('@/assets/images/subscribe_bg.jpg')] bg-cover [background-position:center_38%]"
    >
      <div class="container mx-auto">
      <div class="w-full max-w-sm ml-auto mr-[10%]">
        <p class="text-white text-2xl font-bold tracking-wider mb-3">想知道好吃的餐廳就訂閱</p>
        <Form v-slot="{ errors }" ref="subscribe_form">
          <div class="flex mb-2">
            <Field
              id="email"
              name="Email"
              type="email"
              class="file:text-foreground placeholder:text-muted-foreground border-input flex-1 h-9 min-w-0 rounded-l-md rounded-r-none border bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
              :class="{ 'border-destructive': errors['Email'] }"
              placeholder="coffeet.print@gmail.com"
              rules="email|required"
              v-model="subscribe_email"
            />
            <Button
              type="button"
              class="rounded-l-none text-sm bg-[#4A6581] hover:bg-[#3a5270] border-none"
              :disabled="subscribe_email === '' || !!errors['Email']"
              @click="getSubscribe"
            >
              GO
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
import Swal from 'sweetalert2';
import { Button } from '@/components/ui/Button';
import LocalStorageSupport from '@/Support/LocalStorageSupport';

const subscribe_form = ref(null);
const subscribe_email = ref('');
const subscribe_email_list = ref(LocalStorageSupport('CoffeetPrintSubscribe').getItem() || []);

function getSubscribe() {
  if (subscribe_email_list.value.includes(subscribe_email.value)) {
    Swal.fire('已經加入訂閱，請輸入別的 E-mail');
  } else {
    subscribe_email_list.value.push(subscribe_email.value);
    LocalStorageSupport('CoffeetPrintSubscribe').saveItem(subscribe_email_list.value);
    Swal.fire('已成功加入訂閱！');
  }
  subscribe_email.value = '';
  subscribe_form.value?.resetForm();
}
</script>
