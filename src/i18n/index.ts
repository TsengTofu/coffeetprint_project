import { createI18n } from 'vue-i18n';
import { setLocale as setVeeValidateLocale, localize } from '@vee-validate/i18n';
import zhTWVeeValidate from '@vee-validate/i18n/dist/locale/zh_TW.json';
import enVeeValidate from '@vee-validate/i18n/dist/locale/en.json';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-tw';
import zhTW from './locales/zh-TW';
import en from './locales/en';

export type Locale = 'zh-TW' | 'en';

const STORAGE_KEY = 'app_locale';

// vee-validate 使用底線格式的 locale key
const veeValidateLocaleMap: Record<Locale, string> = {
  'zh-TW': 'zh_TW',
  en: 'en',
};

const dayjsLocaleMap: Record<Locale, string> = {
  'zh-TW': 'zh-tw',
  en: 'en',
};

function getStoredLocale(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'zh-TW' || stored === 'en') return stored;
  return 'zh-TW';
}

// 一次性載入所有 vee-validate 語系
localize({ zh_TW: zhTWVeeValidate, en: enVeeValidate });

export const i18n = createI18n({
  legacy: false,
  locale: getStoredLocale(),
  fallbackLocale: 'zh-TW',
  messages: { 'zh-TW': zhTW, en },
});

/** 同步切換 vue-i18n、vee-validate、dayjs 的語系，並儲存至 localStorage */
export function useLocale() {
  const locale = i18n.global.locale;

  function setLocale(newLocale: Locale) {
    locale.value = newLocale;
    localStorage.setItem(STORAGE_KEY, newLocale);
    setVeeValidateLocale(veeValidateLocaleMap[newLocale]);
    dayjs.locale(dayjsLocaleMap[newLocale]);
  }

  // 初始化 dayjs locale（頁面首次載入時同步）
  dayjs.locale(dayjsLocaleMap[locale.value as Locale]);

  return { locale, setLocale };
}
