<template>
  <div class="p-12 border border-border-muted rounded-2xl bg-surface-subtle text-left">
    <h4 class="text-lg font-bold mb-4">聯絡我們</h4>
    <Form v-slot="{ errors }" ref="contact_form" @submit="onSubmit">
      <div class="space-y-4">
        <div class="flex flex-col gap-1.5">
          <label for="contact_name" class="text-sm font-medium">姓名<span class="text-destructive">*</span></label>
          <Field
            id="contact_name"
            name="姓名"
            type="text"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['姓名'] }"
            placeholder="請輸入姓名"
            rules="required"
            v-model="form.name"
          />
          <error-message name="姓名" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="contact_email" class="text-sm font-medium">信箱<span class="text-destructive">*</span></label>
          <Field
            id="contact_email"
            name="信箱"
            type="email"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['信箱'] }"
            placeholder="請輸入信箱"
            rules="email|required"
            v-model="form.email"
          />
          <error-message name="信箱" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="contact_subject" class="text-sm font-medium">主旨<span class="text-destructive">*</span></label>
          <Field
            id="contact_subject"
            name="主旨"
            type="text"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['主旨'] }"
            placeholder="請輸入主旨"
            rules="required"
            v-model="form.subject"
          />
          <error-message name="主旨" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="contact_message" class="text-sm font-medium">留言<span class="text-destructive">*</span></label>
          <Field
            id="contact_message"
            as="textarea"
            name="留言"
            rows="4"
            class="file:text-foreground placeholder:text-muted-foreground border-input w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['留言'] }"
            placeholder="請輸入您的問題或留言"
            rules="required"
            v-model="form.message"
          />
          <error-message name="留言" class="text-destructive text-sm"></error-message>
        </div>
      </div>
      <Button
        type="submit"
        class="mt-6"
        :disabled="Object.keys(errors).length !== 0"
      >
        送出表單
      </Button>
    </Form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Swal from 'sweetalert2';
import { Button } from '@/components/ui/Button';
import LocalStorageSupport from '@/Support/LocalStorageSupport';

const contact_form = ref(null);
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
});

function onSubmit() {
  const messageList = LocalStorageSupport('CoffeetPrintContactMessages').getItem() || [];
  messageList.push({ ...form.value, created_at: Date.now() });
  LocalStorageSupport('CoffeetPrintContactMessages').saveItem(messageList);

  Swal.fire({ title: '已收到您的訊息，將於 3 個工作天內回覆，謝謝！', icon: 'success' });

  form.value = { name: '', email: '', subject: '', message: '' };
  contact_form.value?.resetForm();
}
</script>
