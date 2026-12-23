<template>
  <Sheet :open="open" @update:open="$emit('update:open', $event)">
    <SheetContent>
      <SheetHeader>
        <SheetTitle>
          {{ status === 'post' ? '新增產品' : '編輯產品' }}
        </SheetTitle>
        <p class="text-sm text-muted-foreground">
          {{ status === 'post' ? '請輸入產品資訊，並設定產品相關圖片。' : '請編輯產品相關資訊。' }}
        </p>
      </SheetHeader>

      <!-- 可捲動內容區 -->
      <div class="flex-1 overflow-y-auto px-6 py-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- 左欄：基本資訊 -->
          <div class="space-y-4">
            <!-- 基本資訊 -->
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">基本資訊</p>
              <div class="space-y-1">
                <label for="product_title" class="text-sm font-medium">產品標題<span class="text-destructive">*</span></label>
                <Input id="product_title" type="text" placeholder="請輸入產品標題" v-model="tempProduct.title" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="space-y-1">
                  <label for="product_category" class="text-sm font-medium">分類<span class="text-destructive">*</span></label>
                  <Input id="product_category" type="text" placeholder="請輸入分類" v-model="tempProduct.category" />
                </div>
                <div class="space-y-1">
                  <label for="product_unit" class="text-sm font-medium">單位<span class="text-destructive">*</span></label>
                  <Input id="product_unit" type="text" placeholder="請輸入單位" v-model="tempProduct.unit" />
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="space-y-1">
                  <label for="product_area" class="text-sm font-medium">地區<span class="text-destructive">*</span></label>
                  <Input id="product_area" type="text" placeholder="請輸入地區" v-model="tempProduct.area" />
                </div>
                <div class="space-y-1">
                  <label for="product_nearby" class="text-sm font-medium">鄰近地標<span class="text-destructive">*</span></label>
                  <Input id="product_nearby" type="text" placeholder="請輸入鄰近的地標" v-model="tempProduct.nearby" />
                </div>
              </div>
            </div>

            <!-- 聯絡資訊 -->
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">聯絡資訊</p>
              <div class="space-y-1">
                <label for="product_address" class="text-sm font-medium">地址<span class="text-destructive">*</span></label>
                <Input id="product_address" type="text" placeholder="請輸入地址" v-model="tempProduct.address" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="space-y-1">
                  <label for="product_phone" class="text-sm font-medium">電話<span class="text-destructive">*</span></label>
                  <Input id="product_phone" type="tel" placeholder="請輸入電話" v-model="tempProduct.phone" />
                </div>
                <div class="space-y-1">
                  <label for="product_website" class="text-sm font-medium">官方網站</label>
                  <Input id="product_website" type="text" placeholder="請輸入官方網站網址" v-model="tempProduct.website" />
                </div>
              </div>
            </div>

            <!-- 價格設定 -->
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">價格設定</p>
              <div class="grid grid-cols-3 gap-2">
                <div class="space-y-1">
                  <label for="origin_price" class="text-sm font-medium">原價<span class="text-destructive">*</span></label>
                  <Input id="origin_price" type="number" min="0" placeholder="原價" v-model.number="tempProduct.origin_price" />
                </div>
                <div class="space-y-1">
                  <label for="product_price" class="text-sm font-medium">售價<span class="text-destructive">*</span></label>
                  <Input id="product_price" type="number" min="0" placeholder="售價" v-model.number="tempProduct.price" />
                </div>
                <div class="space-y-1">
                  <label for="product_rate" class="text-sm font-medium">星級<span class="text-destructive">*</span></label>
                  <Input id="product_rate" type="number" min="1" placeholder="星級" v-model="tempProduct.star_rate" />
                </div>
              </div>
            </div>

            <!-- 描述與備註 -->
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">描述與備註</p>
              <div class="space-y-1">
                <label for="product_description" class="text-sm font-medium">咖啡廳描述</label>
                <Textarea id="product_description" placeholder="請輸入說明內容" v-model="tempProduct.description" class="min-h-[70px]" />
              </div>
              <div class="space-y-1">
                <label for="product_content" class="text-sm font-medium">折價券內容</label>
                <Textarea id="product_content" placeholder="請輸入說明內容" v-model="tempProduct.content" class="min-h-[70px]" />
              </div>
              <div class="space-y-1">
                <label for="product_note" class="text-sm font-medium">備註</label>
                <Textarea id="product_note" placeholder="請輸入備註內容" v-model="tempProduct.note" class="min-h-[50px]" />
              </div>
            </div>

            <!-- 進階資料 -->
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">進階資料</p>
              <div class="space-y-1">
                <label for="product_place_api" class="text-sm font-medium">GooglePlaceAPI 的資料</label>
                <Textarea id="product_place_api" placeholder="請輸入 GooglePlaceAPI json 資料" v-model="tempProduct.place_json" class="min-h-[50px]" />
              </div>
              <div class="space-y-1">
                <label for="product_menu" class="text-sm font-medium">菜單 json 資料</label>
                <Textarea id="product_menu" placeholder="請輸入菜單 json 資料" v-model="tempProduct.product_menu" class="min-h-[50px]" />
              </div>
            </div>

            <!-- 啟用狀態 -->
            <div class="flex items-center gap-2 pt-1">
              <Switch
                id="product_enabled"
                :model-value="!!tempProduct.is_enabled"
                @update:model-value="tempProduct.is_enabled = $event"
              />
              <label for="product_enabled" class="text-sm font-medium cursor-pointer">是否啟用此產品</label>
            </div>
          </div>

          <!-- 右欄：圖片 -->
          <div class="space-y-3">
            <div class="space-y-2 pb-2 border-b">
              <p class="text-sm font-medium">上傳圖片</p>
              <UploadImageComponent />
            </div>
            <div class="space-y-1">
              <label for="product_main_pic" class="text-sm font-medium">主要圖片</label>
              <Input id="product_main_pic" type="text" placeholder="請輸入圖片網址" v-model="tempProduct.imageUrl" />
            </div>
            <div class="flex items-center justify-between">
              <p class="text-sm font-medium flex items-center gap-1">
                <Images :size="16" />多圖新增
              </p>
              <Button variant="outline" size="sm" @click="addNewPic" type="button">
                新增圖片
              </Button>
            </div>
            <template v-if="tempProduct.imagesUrl !== undefined && tempProduct.imagesUrl.length > 0">
              <div
                v-for="(item, key) in tempProduct.imagesUrl"
                :key="key"
                class="space-y-1"
              >
                <FallbackImage
                  :src="tempProduct.imagesUrl[key] || ''"
                  alt="產品圖片"
                  class="w-24 h-24 object-cover rounded"
                />
                <div class="flex items-center gap-2">
                  <Input
                    :id="`product_images_${key}`"
                    type="text"
                    placeholder="請輸入圖片網址"
                    v-model="tempProduct.imagesUrl[key]"
                    class="flex-1"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    @click="removeCurrentPic(key)"
                  >
                    <Trash2 :size="16" />
                  </Button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>

      <SheetFooter>
        <Button variant="outline" @click="$emit('update:open', false)">取消</Button>
        <Button v-if="status === 'post'" @click="addNewProduct">確認</Button>
        <Button v-else @click="editProduct">確認</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

<script>
import { Images, Trash2 } from 'lucide-vue-next';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Switch } from '@/components/ui/Switch';
import FallbackImage from '@/components/Core/FallbackImage.vue';
import UploadImageComponent from '@/components/Admin/UploadImage.vue';

export default {
  name: 'ProductCardComponent',
  components: {
    Images, Trash2,
    Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter,
    Button, Input, Textarea, Switch, FallbackImage, UploadImageComponent,
  },
  props: {
    open: { type: Boolean, default: false },
    status: String,
  },
  emits: ['update:open', 'emit-data'],
  data() {
    return {
      tempProduct: {
        title: '',
        category: '',
        origin_price: 0,
        imagesUrl: [],
        product_menu: {},
      },
      targetID: '',
    };
  },
  methods: {
    addNewPic() {
      if (this.tempProduct.imagesUrl !== undefined) {
        if (this.tempProduct.imagesUrl.length < 5) {
          this.tempProduct.imagesUrl.push('');
        }
      } else {
        this.tempProduct.imagesUrl = [''];
      }
    },
    removeCurrentPic(key) {
      this.tempProduct.imagesUrl.splice(key, 1);
    },
    addNewProduct() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/product`;
      this.axios
        .post(requestUrl, { data: this.tempProduct })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$emit('emit-data', this.tempProduct);
            this.$emit('update:open', false);
          } else {
            this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
          }
        })
        .catch(() => {
          this.$swal({ title: '出了點錯誤，請稍後再嘗試，謝謝。', icon: 'error' });
        });
    },
    editProduct() {
      const requestUrl = `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}/admin/product/${this.tempProduct.id}`;
      this.axios
        .put(requestUrl, { data: this.tempProduct })
        .then((response) => {
          const { success } = response.data;
          if (success) {
            this.$emit('emit-data', this.tempProduct);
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
