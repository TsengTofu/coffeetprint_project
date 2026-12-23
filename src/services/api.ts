import axios from 'axios';
import { authService } from './authService';

const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API}/api/${import.meta.env.VITE_API_PATH}`,
  timeout: 10000,
});

// 自動附加 Admin token
apiClient.interceptors.request.use((config) => {
  const token = authService.getToken();
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
}, (error) => Promise.reject(error));

// 統一 HTTP 錯誤處理
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401) {
      authService.clearToken();
      window.location.hash = '#/login';
    } else if (status === 404) {
      error.userMessage = '找不到資源，請確認操作是否正確。';
    } else if (status >= 500) {
      error.userMessage = '伺服器發生錯誤，請稍後再試。';
    }
    return Promise.reject(error);
  },
);

// --- 產品 ---
export const getAllProducts = () => apiClient.get('/products/all');
export const getProductsByPage = (page = 1) => apiClient.get(`/products?page=${page}`);
export const getProductById = (id: string) => apiClient.get(`/product/${id}`);

// --- 後台產品 ---
export const getAdminProducts = (page = 1) => apiClient.get(`/admin/products?page=${page}`);
export const createProduct = (data: unknown) => apiClient.post('/admin/product', { data });
export const updateProduct = (id: string, data: unknown) => apiClient.put(`/admin/product/${id}`, { data });
export const deleteProduct = (id: string) => apiClient.delete(`/admin/product/${id}`);

// --- 後台訂單 ---
export const getAdminOrders = (page = 1) => apiClient.get(`/admin/orders?page=${page}`);

// --- 後台優惠券 ---
export const getAdminCoupons = (page = 1) => apiClient.get(`/admin/coupons?page=${page}`);
export const createCoupon = (data: unknown) => apiClient.post('/admin/coupon', { data });
export const updateCoupon = (id: string, data: unknown) => apiClient.put(`/admin/coupon/${id}`, { data });
export const deleteCoupon = (id: string) => apiClient.delete(`/admin/coupon/${id}`);

// --- 購物車 ---
export const getCart = () => apiClient.get('/cart');
export const addToCart = (productId: string, qty = 1) => apiClient.post('/cart', { data: { product_id: productId, qty } });
export const updateCartItem = (cartItemId: string, qty: number) => apiClient.put(`/cart/${cartItemId}`, { data: { product_id: cartItemId, qty } });
export const deleteCartItem = (cartItemId: string) => apiClient.delete(`/cart/${cartItemId}`);
export const clearCart = () => apiClient.delete('/carts');

// --- 訂單 ---
export const getOrders = (page = 1) => apiClient.get(`/orders?page=${page}`);
export const getOrderById = (id: string) => apiClient.get(`/order/${id}`);
export const createOrder = (data: unknown) => apiClient.post('/order', { data });
export const payOrder = (id: string) => apiClient.post(`/pay/${id}`);

// --- 優惠券 ---
export const applyCoupon = (code: string) => apiClient.post('/coupon', { data: { code } });

// --- 文章 ---
export const getPosts = (page = 1) => apiClient.get(`/articles?page=${page}`);
export const getPostById = (id: string) => apiClient.get(`/article/${id}`);

// --- 後台文章 ---
export const getAdminArticles = (page = 1) => apiClient.get(`/admin/articles?page=${page}`);
export const getAdminArticleById = (id: string) => apiClient.get(`/admin/article/${id}`);

// --- 身份驗證（在 VITE_API_PATH namespace 之外）---
export const adminSignin = (credentials: unknown) => axios.post(`${import.meta.env.VITE_API}/admin/signin`, credentials);
export const login = (credentials: unknown) => axios.post(`${import.meta.env.VITE_API}/user/login`, credentials);
export const checkAuth = () => {
  const token = authService.getToken();
  return axios.post(`${import.meta.env.VITE_API}/api/user/check`, {}, {
    headers: { Authorization: token },
  });
};
export const logout = () => {
  const token = authService.getToken();
  return axios.post(`${import.meta.env.VITE_API}/logout`, {}, {
    headers: { Authorization: token },
  });
};

export default apiClient;
