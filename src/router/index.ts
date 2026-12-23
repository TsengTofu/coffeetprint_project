import { createRouter, createWebHashHistory } from 'vue-router';
import { authService } from '../services/authService';

// router-view 是畫面顯示的地方：視圖
// router-link 類似於 <a></a> 的效果，可以連結到設定的 path
// path 通常小寫

const routes = [
  // 前台畫面
  {
    path: '/',
    name: 'Layout',
    component: () => import('../views/Front/Layout/Layout.vue'),
    children: [
      // 首頁
      {
        path: '',
        name: 'Entry',
        component: () => import('../views/Front/Entry.vue'),
      },
      // 產品列表頁
      {
        path: 'products',
        name: 'Products',
        component: () => import('../views/Front/Products.vue'),
      },
      // 產品詳細頁
      {
        path: 'detail/:id',
        name: 'ProductDetail',
        component: () => import('../views/Front/ProductDetail.vue'),
      },
      // 購物車頁
      {
        path: 'cart',
        name: 'CartList',
        component: () => import('../views/Front/Cart/Cart.vue'),
      },
      // 填寫購物的人的資料
      {
        path: 'cart/form',
        name: 'CartOrderForm',
        component: () => import('../views/Front/Cart/OrderForm.vue'),
      },
      // 回傳的訂單資料，連結點了之後會往下付款
      {
        path: 'order/:id',
        name: 'OrderPayment',
        component: () => import('../views/Front/Cart/OrderPayment.vue'),
      },
      // 訂單完成頁面，導購
      {
        path: 'order/complete/:id',
        name: 'OrderComplete',
        component: () => import('../views/Front/Cart/OrdeComplete.vue'),
      },
      // 關於我們
      {
        path: 'about',
        name: 'About',
        component: () => import('../views/Front/About.vue'),
      },
      // 收藏列表頁
      {
        path: 'favorite',
        name: 'Favorite',
        component: () => import('../views/Front/Favorite.vue'),
      },
      // 文章列表頁
      {
        path: 'posts',
        name: 'Posts',
        component: () => import('../views/Front/Post/Posts.vue'),
      },
      // 文章單頁面
      {
        path: 'post/detail/:id',
        name: 'PostDetail',
        component: () => import('../views/Front/Post/PostDetail.vue'),
      },
    ],
  },
  // 登入頁，不顯示在前台也沒關係
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Front/Login.vue'),
  },
  // 後台畫面
  {
    path: '/admin',
    name: 'Dashboard',
    component: () => import('../views/Admin/Dashboard.vue'),
    beforeEnter: (_to: unknown, _from: unknown, next: (path?: string) => void) => {
      if (authService.isLoggedIn()) {
        next();
      } else {
        next('/login');
      }
    },
    children: [
      {
        path: '',
        name: 'AdminEntry',
        component: () => import('../views/Admin/Entry.vue'),
      },
      // 產品
      {
        path: 'products',
        name: 'AdminProducts',
        component: () => import('../views/Admin/AdminProducts.vue'),
      },
      // 訂單列表頁
      {
        path: 'orders',
        name: 'AdminOrders',
        component: () => import('../views/Admin/AdminOrders.vue'),
      },
      // 優惠券
      {
        path: 'coupons',
        name: 'AdminCoupons',
        component: () => import('../views/Admin/AdminCoupons.vue'),
      },
      // 文章列表
      {
        path: 'posts',
        name: 'AdminPosts',
        component: () => import('../views/Admin/AdminPost/AdminPosts.vue'),
      },
      // 新增文章頁面
      {
        path: 'post/new',
        name: 'AdminPostNew',
        component: () => import('../views/Admin/AdminPost/AdminPostNew.vue'),
      },
      // 文章編輯頁面
      {
        path: 'post/detail/:id',
        name: 'AdminPostDetail',
        component: () => import('../views/Admin/AdminPost/AdminPostDetail.vue'),
      },
    ],
  },
  // 錯誤頁面的做法 -> 404 頁面
  {
    path: '/:pathMatch(.*)*',
    name: 'ErrorPage',
    component: () => import('../views/Core/NotFound.vue'),
  },
];

// 路由設定
const router = createRouter({
  history: createWebHashHistory(),
  routes,
  linkActiveClass: '',
  scrollBehavior() {
    return {
      top: 0,
      behavior: 'smooth',
    };
  },
});

export default router;
