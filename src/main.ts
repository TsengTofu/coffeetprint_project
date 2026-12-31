import { createApp } from 'vue';
import CKEditor from '@ckeditor/ckeditor5-vue';
import VueLoading from 'vue-loading-overlay';
import 'vue-loading-overlay/dist/vue-loading.css';
// vee-validate 規則
import {
  Field, Form, ErrorMessage, defineRule, configure,
} from 'vee-validate';
import * as rules from '@vee-validate/rules';
// i18n（含 vee-validate / dayjs 語系初始化）
import { i18n } from './i18n';
import VueAxios from 'vue-axios';
import apiClient from './services/api';
import { createPinia } from 'pinia';
import dayjs from 'dayjs';
import { emitter } from './emitter';
// AOS
import AOS from 'aos';
import 'aos/dist/aos.css';
// Tailwind CSS
import './assets/styles/main.css';
import App from './App.vue';
import router from './router';

// 定義 vee-validate 驗證規則
const { required, email, min } = rules;
defineRule('required', required);
defineRule('email', email);
defineRule('min', min);
configure({ validateOnInput: true });

// 全部加入（過濾非函式的匯出，例如 `all`）
Object.keys(rules).forEach((rule) => {
  if (typeof (rules as Record<string, unknown>)[rule] === 'function') {
    defineRule(rule, (rules as Record<string, unknown>)[rule] as never);
  }
});

// AOS
AOS.init({
  duration: 600,
  once: true,
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(i18n);
app.use(VueAxios, apiClient);
app.use(CKEditor);
app.use(VueLoading);
app.use(AOS);
app.config.globalProperties.$dayjs = dayjs;

// 註冊 vee-validate 三個全域元件
app.component('Form', Form);
app.component('Field', Field);
app.component('ErrorMessage', ErrorMessage);
// emitter
app.config.globalProperties.emitter = emitter;

app.mount('#app');
