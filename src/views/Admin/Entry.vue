<template>
  <div class="space-y-8">
    <!-- 頁面標題 -->
    <div>
      <h1 class="text-2xl font-extrabold text-brand-dark">後台總覽</h1>
      <p class="text-sm text-muted-foreground mt-1">歡迎回來！以下是目前的資料概況。</p>
    </div>

    <!-- 統計卡片 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-5 relative overflow-hidden"
      >
        <div class="absolute left-0 top-5 w-1.5 h-10 rounded-r" :class="stat.accent"></div>
        <div class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" :class="stat.iconBg">
          <component :is="stat.icon" :size="24" :class="stat.iconColor" />
        </div>
        <div>
          <p class="text-2xl font-extrabold text-brand-dark leading-none">
            <span v-if="stat.loading" class="inline-block w-10 h-7 bg-gray-200 rounded animate-pulse"></span>
            <span v-else>{{ stat.value }}</span>
          </p>
          <p class="text-xs text-muted-foreground mt-1">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- 最近訂單 -->
    <div class="bg-white rounded-2xl p-8 shadow-sm relative before:content-[''] before:block before:w-1.5 before:h-8 before:bg-brand-dark before:absolute before:left-0 before:top-9 before:z-10">
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-1">
          <p class="text-brand-dark text-xl font-extrabold m-0">最近訂單</p>
          <ClipboardList class="text-brand-dark" :size="20" />
        </div>
        <router-link
          to="/admin/orders"
          class="text-sm text-brand hover:underline flex items-center gap-0.5"
        >
          查看全部 <ChevronRight :size="14" />
        </router-link>
      </div>

      <!-- Loading 骨架 -->
      <div v-if="ordersLoading" class="space-y-3">
        <div v-for="i in 5" :key="i" class="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
      </div>

      <!-- 空狀態 -->
      <div v-else-if="recentOrders.length === 0" class="text-center text-muted-foreground py-8 text-sm">
        目前沒有訂單資料
      </div>

      <!-- 訂單表格 -->
      <table v-else class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-100 text-muted-foreground">
            <th class="text-left pb-3 font-medium">建立時間</th>
            <th class="text-left pb-3 font-medium">客戶</th>
            <th class="text-right pb-3 font-medium">金額</th>
            <th class="text-center pb-3 font-medium">狀態</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="order in recentOrders"
            :key="order.id"
            class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
          >
            <td class="py-3 text-muted-foreground">{{ formatDate(order.create_at) }}</td>
            <td class="py-3 font-medium">{{ order.user?.name || '—' }}</td>
            <td class="py-3 text-right">NT$&nbsp;{{ order.total?.toLocaleString() }}</td>
            <td class="py-3 text-center">
              <span
                class="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                :class="order.is_paid ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'"
              >
                {{ order.is_paid ? '已付款' : '未付款' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 快速入口 -->
    <div class="bg-white rounded-2xl p-8 shadow-sm relative before:content-[''] before:block before:w-1.5 before:h-8 before:bg-brand-dark before:absolute before:left-0 before:top-9 before:z-10">
      <div class="flex items-center gap-1 mb-6">
        <p class="text-brand-dark text-xl font-extrabold m-0">快速操作</p>
        <Zap class="text-brand-dark" :size="24" />
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <router-link
          v-for="shortcut in shortcuts"
          :key="shortcut.to"
          :to="shortcut.to"
          class="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-gray-100 hover:border-brand hover:bg-brand-light transition-colors group"
        >
          <component :is="shortcut.icon" :size="24" class="text-gray-400 group-hover:text-brand transition-colors" />
          <span class="text-sm font-medium text-gray-600 group-hover:text-brand-dark transition-colors">{{ shortcut.label }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { Store, ReceiptText, Tag, FileText, SquarePlus, FileEdit, Zap, ClipboardList, ChevronRight } from 'lucide-vue-next';
import { getAdminProducts, getAdminOrders, getAdminCoupons, getPosts } from '../../services/api';

export default {
  name: 'AdminEntry',
  components: { Zap, ClipboardList, ChevronRight },
  data() {
    return {
      ordersLoading: true,
      recentOrders: [],
      stats: [
        {
          label: '產品總數',
          value: 0,
          loading: true,
          icon: Store,
          iconBg: 'bg-amber-50',
          iconColor: 'text-amber-600',
          accent: 'bg-amber-400',
        },
        {
          label: '訂單總數',
          value: 0,
          loading: true,
          icon: ReceiptText,
          iconBg: 'bg-blue-50',
          iconColor: 'text-blue-600',
          accent: 'bg-blue-400',
        },
        {
          label: '優惠券數',
          value: 0,
          loading: true,
          icon: Tag,
          iconBg: 'bg-green-50',
          iconColor: 'text-green-600',
          accent: 'bg-green-400',
        },
        {
          label: '文章篇數',
          value: 0,
          loading: true,
          icon: FileText,
          iconBg: 'bg-purple-50',
          iconColor: 'text-purple-600',
          accent: 'bg-purple-400',
        },
      ],
      shortcuts: [
        { to: '/admin/products', icon: SquarePlus, label: '新增產品' },
        { to: '/admin/orders', icon: ReceiptText, label: '管理訂單' },
        { to: '/admin/coupons', icon: Tag, label: '管理優惠券' },
        { to: '/admin/posts', icon: FileEdit, label: '管理文章' },
      ],
    };
  },
  methods: {
    formatDate(timestamp) {
      return new Date(timestamp * 1000).toLocaleDateString('zh-TW', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
    },
    async fetchStats() {
      const apis = [
        { fn: getAdminProducts, key: 0, countKey: 'products' },
        { fn: getAdminOrders, key: 1, countKey: 'orders' },
        { fn: getAdminCoupons, key: 2, countKey: 'coupons' },
        { fn: getPosts, key: 3, countKey: 'articles' },
      ];

      await Promise.allSettled(
        apis.map(({ fn, key, countKey }) =>
          fn().then((res) => {
            if (res.data.success) {
              const items = res.data[countKey];
              const pagination = res.data.pagination;
              const count = pagination?.total
                ?? (Array.isArray(items) ? items.length : Object.keys(items ?? {}).length);
              this.stats[key].value = count;
            }
            this.stats[key].loading = false;
          }).catch(() => {
            this.stats[key].loading = false;
          }),
        ),
      );
    },
    async fetchRecentOrders() {
      try {
        const res = await getAdminOrders();
        if (res.data.success) {
          const ordersData = res.data.orders;
          const ordersArray = Array.isArray(ordersData)
            ? ordersData
            : Object.values(ordersData ?? {});
          this.recentOrders = ordersArray
            .sort((a, b) => b.create_at - a.create_at)
            .slice(0, 5);
        }
      } catch {
        // 靜默失敗，顯示空狀態
      } finally {
        this.ordersLoading = false;
      }
    },
  },
  mounted() {
    this.fetchStats();
    this.fetchRecentOrders();
  },
};
</script>
