<template>
  <Sheet :open="open" @update:open="$emit('update:open', $event)">
    <SheetContent>
      <SheetHeader>
        <SheetTitle>
          {{ status === 'post' ? '新增文章' : '編輯文章' }}
        </SheetTitle>
        <p class="text-sm text-muted-foreground">
          {{ status === 'post' ? '請輸入文章基本資訊。' : '請編輯文章相關資訊。' }}
        </p>
      </SheetHeader>

      <div class="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        <div class="space-y-1">
          <label for="post_title" class="text-sm font-medium">標題<span class="text-destructive">*</span></label>
          <Input id="post_title" type="text" placeholder="請輸入文章標題" v-model="tempArticle.title" />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1">
            <label for="post_area" class="text-sm font-medium">縣市</label>
            <Input id="post_area" type="text" placeholder="縣市" v-model="tempArticle.area" />
          </div>
          <div class="space-y-1">
            <label for="post_nearby" class="text-sm font-medium">靠近地標</label>
            <Input id="post_nearby" type="text" placeholder="靠近地標" v-model="tempArticle.nearby" />
          </div>
        </div>

        <div class="space-y-1">
          <label for="post_cafe_name" class="text-sm font-medium">主推薦店家名稱</label>
          <Input id="post_cafe_name" type="text" placeholder="請輸入主推薦店家名稱" v-model="tempArticle.cafe_name" />
        </div>

        <div class="space-y-1">
          <label for="post_suggestion" class="text-sm font-medium">店家描述</label>
          <Input id="post_suggestion" type="text" placeholder="店家描述" v-model="tempArticle.suggestion" />
        </div>

        <div class="space-y-1">
          <label for="post_author" class="text-sm font-medium">作者</label>
          <Input id="post_author" type="text" placeholder="請輸入作者" v-model="tempArticle.author" />
        </div>

        <div class="space-y-1">
          <label for="post_avatar" class="text-sm font-medium">頭貼網址</label>
          <Input id="post_avatar" type="text" placeholder="請輸入頭貼網址" v-model="tempArticle.avatar" />
        </div>

        <div class="space-y-1">
          <label for="post_image" class="text-sm font-medium">圖片網址</label>
          <Input id="post_image" type="text" placeholder="請輸入圖片連結" v-model="tempArticle.imageUrl" />
        </div>

        <div class="space-y-1">
          <label for="post_create_at" class="text-sm font-medium">文章建立日期</label>
          <Input id="post_create_at" type="date" v-model="createAtDate" />
        </div>

        <div class="space-y-1">
          <label for="post_description" class="text-sm font-medium">文章描述</label>
          <Textarea id="post_description" placeholder="請輸入文章描述" v-model="tempArticle.description" class="min-h-[80px]" />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium">標籤</label>
          <div class="flex flex-wrap gap-2">
            <div
              v-for="(tag, key) in tempArticle.tag"
              :key="key"
              class="flex items-center gap-1"
            >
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
              v-if="!tempArticle.tag.length || tempArticle.tag[tempArticle.tag.length - 1]"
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

        <div class="flex items-center gap-2 pt-1">
          <Switch
            id="post_isPublic"
            :model-value="!!tempArticle.isPublic"
            @update:model-value="tempArticle.isPublic = $event"
          />
          <label for="post_isPublic" class="text-sm font-medium cursor-pointer">是否公開</label>
        </div>
      </div>

      <SheetFooter>
        <Button variant="outline" @click="$emit('update:open', false)">取消</Button>
        <Button v-if="status === 'post'" @click="addNewPost">確認</Button>
        <Button v-else @click="editPost">確認</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

<script>
import { X } from 'lucide-vue-next';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Switch } from '@/components/ui/Switch';

export default {
  name: 'PostCardComponent',
  components: {
    Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
    Button, Input, Textarea, Switch, X,
  },
  props: {
    open: { type: Boolean, default: false },
    status: String,
  },
  emits: ['update:open'],
  data() {
    return {
      tempArticle: {
        title: '',
        area: '',
        nearby: '',
        avatar: '',
        cafe_name: '',
        suggestion: '',
        imageUrl: '',
        author: '',
        description: '',
        tag: [],
        isPublic: false,
        create_at: Math.floor(Date.now() / 1000),
      },
      createAtDate: new Date().toISOString().slice(0, 10),
    };
  },
  watch: {
    createAtDate(val) {
      if (val) {
        this.tempArticle.create_at = Math.floor(new Date(val).getTime() / 1000);
      }
    },
    'tempArticle.create_at': {
      immediate: true,
      handler(val) {
        if (val) {
          const d = new Date(val * 1000);
          this.createAtDate = d.toISOString().slice(0, 10);
        }
      },
    },
  },
  methods: {
    addNewPost() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/article`;
      this.axios
        .post(requestUrl, { data: this.tempArticle })
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            this.$swal(message);
            this.$emit('update:open', false);
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    editPost() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/article/${this.tempArticle.id}`;
      this.axios
        .put(requestUrl, { data: this.tempArticle })
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            this.$swal(message);
            this.$emit('update:open', false);
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
  },
};
</script>
