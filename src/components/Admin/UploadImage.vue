<template>
  <div class="space-y-2">
    <input
      ref="fileInput"
      type="file"
      name="file-to-upload"
      class="hidden"
      @change="uploadImage"
    />
    <Button type="button" variant="outline" class="gap-1 w-full" @click="$refs.fileInput.click()">
      <CloudUpload :size="14" />
      選擇圖片上傳
    </Button>
    <template v-if="url">
      <img :src="url" alt="已上傳圖片" class="w-24 h-24 object-cover rounded border" />
      <div class="flex items-center gap-2">
        <Input
          type="text"
          v-model="url"
          ref="imageUrl"
          class="flex-1"
          readonly
        />
        <Button type="button" variant="secondary" size="sm" @click="copyImageUrl">
          <Copy :size="14" />
          複製網址
        </Button>
      </div>
    </template>
  </div>
</template>

<script>
import { CloudUpload, Copy } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default {
  name: 'UploadImageComponent',
  components: { CloudUpload, Copy, Button, Input },
  data() {
    return {
      url: '',
    };
  },
  methods: {
    uploadImage(e) {
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append('file-to-upload', file);
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/upload`;
      this.axios
        .post(requestUrl, formData)
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$swal('成功上傳');
            this.url = response.data.imageUrl;
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    copyImageUrl() {
      navigator.clipboard.writeText(this.url).catch(() => {
        this.$refs.imageUrl.$el.select();
        document.execCommand('copy');
      });
    },
  },
};
</script>
