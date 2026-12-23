import type { Dayjs } from 'dayjs';
import type { Emitter } from 'mitt';

type Events = {
  openCart: void;
  clearCartList: void;
  updateCartList: number | void;
  updateFavoriteList: string;
  addToFavoriteList: string;
  showCurrentCafe: string;
};

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $dayjs: (date?: string | number | Date) => Dayjs;
    emitter: Emitter<Events>;
  }
}

export {};
