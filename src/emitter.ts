import mitt from 'mitt';

type Events = {
  openCart: void;
  clearCartList: void;
  updateCartList: number | void;
  updateFavoriteList: string;
  addToFavoriteList: string;
  showCurrentCafe: string;
};

export const emitter = mitt<Events>();
