<template>
  <div class="p-12 border border-border-muted rounded-2xl bg-surface-subtle">
    <h4 class="text-lg font-bold mb-4">填寫預定資料</h4>
    <Form
      v-slot="{ errors }"
      @submit="onSubmit"
    >
      <div class="space-y-4">
        <div class="flex flex-col gap-1.5">
          <label for="name" class="text-sm font-medium">姓名<span class="text-destructive">*</span></label>
          <Field
            id="name"
            name="姓名"
            type="text"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['姓名'] }"
            placeholder="請輸入姓名"
            rules="required"
            v-model="form.user.name"
          />
          <error-message name="姓名" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="email" class="text-sm font-medium">信箱<span class="text-destructive">*</span></label>
          <Field
            id="email"
            name="信箱"
            type="email"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['信箱'] }"
            placeholder="請輸入信箱"
            rules="email|required"
            v-model="form.user.email"
          />
          <error-message name="信箱" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="tel" class="text-sm font-medium">手機號碼<span class="text-destructive">*</span></label>
          <Field
            id="tel"
            name="手機號碼"
            type="tel"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['手機號碼'] }"
            placeholder="請輸入手機號碼（支援國際格式）"
            :rules="{ required: true, regex: /^[+\d][\d\s\-().]{6,19}$/ }"
            v-model="form.user.tel"
          />
          <error-message name="手機號碼" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="address" class="text-sm font-medium">地址<span class="text-destructive">*</span></label>
          <Field
            id="address"
            name="地址"
            type="text"
            class="file:text-foreground placeholder:text-muted-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            :class="{ 'border-destructive': errors['地址'] }"
            placeholder="請輸入地址"
            rules="required"
            v-model="form.user.address"
          />
          <error-message name="地址" class="text-destructive text-sm"></error-message>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="product_description" class="text-sm font-medium">留言</label>
          <Textarea
            id="product_description"
            rows="3"
            placeholder="請輸入說明內容"
            v-model="form.message"
          />
        </div>
      </div>
      <Button
        type="submit"
        variant="outline"
        class="mt-6"
        :disabled="Object.keys(errors).length !== 0 || isEmpty"
      >
        送出預定資料
      </Button>
    </Form>
  </div>
</template>

<script>
import { toast } from 'vue-sonner';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { emitter } from '@/emitter';

export default {
  name: 'CustomerOrderFormComponent',
  components: {
    Button,
    Textarea,
  },
  data() {
    return {
      isEmpty: true,
      form: {
        user: {
          name: '',
          email: '',
          tel: '',
          address: '',
        },
        message: '',
      },
    };
  },
  methods: {
    checkIsEmpty() {
      const dataIsEmpty = Object.keys(this.form.user).filter((item) => this.form.user[item] === '');
      if (dataIsEmpty.length === 0) {
        this.isEmpty = false;
      } else {
        this.isEmpty = true;
      }
    },
    onSubmit() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/order`;
      const data = this.form;
      this.axios
        .post(requestUrl, { data })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            emitter.emit('clearCartList');
            const { orderId } = response.data;
            this.$router.push(`/order/${orderId}`);
          }
        })
        .catch(() => {
          toast.error('出了點錯誤，請稍後再嘗試，謝謝。');
        });
    },
  },
  watch: {
    form: {
      handler() {
        this.checkIsEmpty();
      },
      deep: true,
    },
  },
  mounted() {
    this.checkIsEmpty();
  },
};
</script>
