<template>
  <div class="admin-card w-full max-w-5xl">
    <div class="flex items-center justify-between py-6 pb-4">
      <div class="flex items-center gap-1">
        <p class="text-brand-dark text-2xl font-extrabold m-0">文章清單</p>
        <FileText class="text-brand-dark" :size="24" />
      </div>
      <Button class="gap-1 rounded-full" @click="$router.push({ name: 'AdminPostNew' })">
        <Plus :size="16" /> 新增文章
      </Button>
    </div>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>文章編號</TableHead>
          <TableHead>標題</TableHead>
          <TableHead>是否公開</TableHead>
          <TableHead>編輯</TableHead>
          <TableHead>刪除</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <template v-if="isLoading">
          <TableRow v-for="i in 5" :key="'sk_' + i">
            <TableCell v-for="j in 5" :key="j">
              <div class="h-4 bg-gray-100 rounded animate-pulse" />
            </TableCell>
          </TableRow>
        </template>
        <template v-else-if="post_list.length === 0">
          <TableRow>
            <TableCell colspan="5" class="text-center text-muted-foreground py-10 text-sm">
              目前沒有文章資料
            </TableCell>
          </TableRow>
        </template>
        <template v-else>
          <TableRow
            v-for="(post, key) in post_list"
            :key="'post_' + key"
          >
            <TableCell class="text-xs text-muted-foreground">{{ post.id }}</TableCell>
            <TableCell>{{ post.title || '(無標題)' }}</TableCell>
            <TableCell>
              <span :class="post.isPublic ? 'text-green-600' : 'text-gray-400'" class="text-sm">
                {{ post.isPublic ? '公開' : '未公開' }}
              </span>
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                class="cursor-pointer"
                @click="$router.push({ name: 'AdminPostDetail', params: { id: post.id } })"
              >
                <Pencil :size="16" />
              </Button>
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                class="cursor-pointer"
                @click="targetItem = post; showConfirmModal = true"
              >
                <Trash2 :size="16" />
              </Button>
            </TableCell>
          </TableRow>
        </template>
      </TableBody>
    </Table>
    <ConfirmModalComponent
      v-model:open="showConfirmModal"
      @emit-delete="deleteCurrentPost"
    >
      <template v-slot:delete_item>文章</template>
      <template v-slot:delete_content>
        <p class="text-sm">{{ targetItem.title || targetItem.id }}</p>
      </template>
    </ConfirmModalComponent>
  </div>
</template>

<script>
import { FileText, Plus, Pencil, Trash2 } from 'lucide-vue-next';
import ConfirmModalComponent from '../../Core/Modal/ConfirmModal.vue';
import { Button } from '@/components/ui/Button';
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from '@/components/ui/Table';
import { getAdminArticles } from '@/services/api';

export default {
  name: 'PostListComponent',
  components: {
    FileText, Plus, Pencil, Trash2,
    ConfirmModalComponent,
    Button,
    Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  },
  data() {
    return {
      isLoading: true,
      post_list: [],
      targetItem: {},
      showConfirmModal: false,
    };
  },
  methods: {
    getPostList() {
      this.isLoading = true;
      getAdminArticles()
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.post_list = response.data.articles;
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
    deleteCurrentPost() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/article/${this.targetItem.id}`;
      this.axios.delete(requestUrl)
        .then((response) => {
          const { success, message } = response.data;
          if (success) {
            this.$swal(message);
            this.getPostList();
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
  },
  mounted() {
    this.getPostList();
  },
};
</script>
