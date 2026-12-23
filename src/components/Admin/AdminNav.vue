<template>
  <nav class="bg-gray-900 text-white relative">
    <div class="px-4 flex items-center justify-between h-14">
      <router-link to="/admin" class="text-white font-bold hover:text-gray-300">
        {{ t('admin.title') }}
      </router-link>
      <Button
        variant="ghost"
        size="icon"
        class="lg:hidden text-white hover:bg-white/20 hover:text-white"
        @click="isMenuOpen = !isMenuOpen"
      >
        <Menu :size="20" />
      </Button>
      <ul
        :class="[
          'flex-col lg:flex-row gap-1',
          isMenuOpen ? 'flex' : 'hidden lg:flex',
          'absolute lg:static top-14 left-0 right-0 bg-gray-900 lg:bg-transparent p-4 lg:p-0 z-50 list-none m-0',
        ]"
      >
        <li>
          <router-link to="/admin" exact-active-class="bg-white/20 text-white rounded" class="block px-3 py-2 text-white hover:text-gray-300 rounded text-sm">
            {{ t('admin.dashboard') }}
          </router-link>
        </li>
        <li>
          <router-link to="/admin/orders" class="block px-3 py-2 text-white hover:text-gray-300 rounded text-sm" active-class="bg-white/20 text-white rounded">
            {{ t('admin.orders') }}
          </router-link>
        </li>
        <li>
          <router-link to="/admin/products" class="block px-3 py-2 text-white hover:text-gray-300 rounded text-sm" active-class="bg-white/20 text-white rounded">
            {{ t('admin.products') }}
          </router-link>
        </li>
        <li>
          <router-link to="/admin/coupons" class="block px-3 py-2 text-white hover:text-gray-300 rounded text-sm" active-class="bg-white/20 text-white rounded">
            {{ t('admin.coupons') }}
          </router-link>
        </li>
        <li>
          <router-link to="/admin/posts" class="block px-3 py-2 text-white hover:text-gray-300 rounded text-sm" active-class="bg-white/20 text-white rounded">
            {{ t('admin.posts') }}
          </router-link>
        </li>
        <li>
          <Button
            variant="ghost"
            class="text-white hover:text-gray-300 hover:bg-white/10 gap-1 h-auto px-3 py-2 text-sm"
            @click="emit('signOut')"
          >
            <LogOut :size="16" />{{ t('admin.logout') }}
          </Button>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Menu, LogOut } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';

const { t } = useI18n();
const emit = defineEmits<{ signOut: [] }>();
const isMenuOpen = ref(false);
</script>
