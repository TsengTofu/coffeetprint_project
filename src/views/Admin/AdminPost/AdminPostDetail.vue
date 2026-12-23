<template>
  <div class="container py-6 space-y-4">
    <Button variant="outline" class="gap-1" @click="router.push({ name: 'AdminPosts' })">
      <ArrowLeft :size="14" />
      返回文章列表
    </Button>
    <UploadImageComponent />
    <div class="grid grid-cols-2 gap-4">
      <div class="space-y-3">
        <div class="space-y-1">
          <label for="area" class="text-sm font-medium">縣市</label>
          <Input id="area" type="text" placeholder="縣市" v-model="tempArticle.area" />
        </div>
        <div class="space-y-1">
          <label for="nearby" class="text-sm font-medium">靠近地標</label>
          <Input id="nearby" type="text" placeholder="請輸入靠近地標" v-model="tempArticle.nearby" />
        </div>
        <div class="space-y-1">
          <label for="avatar" class="text-sm font-medium">頭貼網址</label>
          <Input id="avatar" type="text" placeholder="請輸入頭貼網址" v-model="tempArticle.avatar" />
        </div>
        <div class="space-y-1">
          <label for="cafe_name" class="text-sm font-medium">主推薦店家名稱</label>
          <Input id="cafe_name" type="text" placeholder="請輸入主推薦店家名稱" v-model="tempArticle.cafe_name" />
        </div>
        <div class="space-y-1">
          <label for="suggestion" class="text-sm font-medium">店家描述</label>
          <Input id="suggestion" type="text" placeholder="店家描述" v-model="tempArticle.suggestion" />
        </div>
        <div class="space-y-1">
          <label for="title" class="text-sm font-medium">標題</label>
          <Input id="title" type="text" placeholder="請輸入標題" v-model="tempArticle.title" />
        </div>
        <div class="space-y-1">
          <label for="image" class="text-sm font-medium">圖片網址</label>
          <Input id="image" type="text" placeholder="請輸入圖片連結" v-model="tempArticle.imageUrl" />
        </div>
        <div class="space-y-1">
          <label for="author" class="text-sm font-medium">作者</label>
          <Input id="author" type="text" placeholder="請輸入作者" v-model="tempArticle.author" />
        </div>
        <div class="space-y-1">
          <label for="create_at" class="text-sm font-medium">文章建立日期</label>
          <Input id="create_at" type="date" v-model="createAtDate" />
        </div>
      </div>
      <div class="space-y-3">
        <div class="space-y-1">
          <label class="text-sm font-medium">標籤</label>
          <div class="flex flex-wrap gap-1">
            <div v-for="(label, key) in tempArticle.tag" :key="key" class="flex items-center gap-1">
              <Input
                type="text"
                placeholder="請輸入標籤"
                v-model="tempArticle.tag[key]"
                class="w-28 h-8 text-sm"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                class="h-8 w-8 shrink-0 text-destructive hover:text-destructive"
                @click="tempArticle.tag.splice(key, 1)"
              >
                <X :size="14" />
              </Button>
            </div>
            <Button
              v-if="tempArticle.tag[tempArticle.tag.length - 1] || !tempArticle.tag.length"
              type="button"
              variant="outline"
              size="sm"
              class="h-8"
              @click="tempArticle.tag.push('')"
            >
              新增標籤
            </Button>
          </div>
        </div>
        <div class="space-y-1">
          <label for="description" class="text-sm font-medium">文章描述</label>
          <Textarea
            id="description"
            placeholder="請輸入文章描述"
            v-model="tempArticle.description"
            class="min-h-[80px]"
          />
        </div>
        <div class="flex items-center gap-2">
          <input
            id="isPublic"
            type="checkbox"
            :checked="!!tempArticle.isPublic"
            @change="tempArticle.isPublic = ($event.target as HTMLInputElement).checked"
            class="w-4 h-4 accent-brand cursor-pointer"
          />
          <label for="isPublic" class="text-sm font-medium cursor-pointer">是否公開</label>
        </div>
      </div>
    </div>
    <ckeditor :editor="editor" :config="editorConfig" v-model="tempArticle.content" class="min-h-[500px]" />
    <div class="flex items-center gap-2">
      <Button variant="outline" @click="router.push({ name: 'AdminPosts' })">取消</Button>
      <Button type="button" @click="editPost">確認編輯</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, getCurrentInstance } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ArrowLeft, X } from 'lucide-vue-next';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import apiClient from '@/services/api';
import UploadImageComponent from '@/components/Admin/UploadImage.vue';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

const router = useRouter();
const route = useRoute();
const { proxy } = getCurrentInstance()!;

const tempArticle = ref<any>({ tag: [''], create_at: 0, isPublic: false });
const createAtDate = ref('');
const editor = ClassicEditor;
const editorConfig = { toolbar: ['heading', 'typing', 'bold', 'italic', '|', 'link'] };

watch(createAtDate, (val) => {
  if (val) tempArticle.value.create_at = Math.floor(new Date(val).getTime() / 1000);
});

function getSinglePostContent() {
  apiClient.get(`/admin/article/${route.params.id}`)
    .then((response) => {
      if (response.data.success) {
        tempArticle.value = response.data.article;
        if (tempArticle.value.create_at) {
          createAtDate.value = new Date(tempArticle.value.create_at * 1000).toISOString().slice(0, 10);
        }
      }
    })
    .catch(() => {
      proxy.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
    });
}

function editPost() {
  // TODO: 移除假 content，改由 CKEditor 輸出填入
  const payload = {
    ...tempArticle.value,
    isPublic: Boolean(tempArticle.value.isPublic),
    content: tempArticle.value.content || '<p>（待補充文章內文）</p>',
  };
  apiClient.put(`/admin/article/${tempArticle.value.id}`, { data: payload })
    .then((response) => {
      if (response.data.success) {
        proxy.$swal('文章已成功更新');
      } else {
        proxy.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
      }
    })
    .catch(() => {
      proxy.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
    });
}

onMounted(() => {
  getSinglePostContent();
});
</script>
