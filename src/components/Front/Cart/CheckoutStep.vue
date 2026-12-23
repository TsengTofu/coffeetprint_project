<template>
  <div class="max-xs:mb-8">
    <ul class="p-0 mx-auto flex">
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:font-medium max-xs:p-0 max-xs:after:p-0 max-xs:after:pt-1 max-xs:after:text-[0.8rem]"
        :class="getStepClass('check_cart')"
        style="--step: '確認品項'"
      >
        <span class="step-icon inline-flex items-center justify-center rounded-full w-[4.5rem] h-[4.5rem] border-2 border-border-muted m-0 shrink-0 text-base leading-[27px] max-xs:w-10 max-xs:h-10 max-xs:[&_svg]:w-[1.2rem] max-xs:[&_svg]:h-[1.2rem]">
          <Check v-if="isCompleted('check_cart')" :size="28" />
          <ShoppingCart v-else :size="28" />
        </span>
      </li>
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:opacity-0 max-xs:p-0 max-xs:w-[10%] max-xs:after:p-0 max-xs:after:h-[0.8rem]"
        style="--step: '確認品項'"
      >
        <div
          class="w-full h-[2px] bg-border-muted block"
          :class="isPast('check_cart') ? 'bg-brand' : ''"
        ></div>
      </li>
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:font-medium max-xs:p-0 max-xs:after:p-0 max-xs:after:pt-1 max-xs:after:text-[0.8rem]"
        :class="getStepClass('order_info')"
        style="--step: '填寫資料'"
      >
        <span class="step-icon inline-flex items-center justify-center rounded-full w-[4.5rem] h-[4.5rem] border-2 border-border-muted m-0 shrink-0 text-base leading-[27px] max-xs:w-10 max-xs:h-10 max-xs:[&_svg]:w-[1.2rem] max-xs:[&_svg]:h-[1.2rem]">
          <Check v-if="isCompleted('order_info')" :size="28" />
          <List v-else :size="28" />
        </span>
      </li>
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:opacity-0 max-xs:p-0 max-xs:w-[10%] max-xs:after:p-0 max-xs:after:h-[0.8rem]"
        style="--step: '確認結帳'"
      >
        <div
          class="w-full h-[2px] bg-border-muted block"
          :class="isPast('order_info') ? 'bg-brand' : ''"
        ></div>
      </li>
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:font-medium max-xs:p-0 max-xs:after:p-0 max-xs:after:pt-1 max-xs:after:text-[0.8rem]"
        :class="getStepClass('order_payment')"
        style="--step: '確認結帳'"
      >
        <span class="step-icon inline-flex items-center justify-center rounded-full w-[4.5rem] h-[4.5rem] border-2 border-border-muted m-0 shrink-0 text-base leading-[27px] max-xs:w-10 max-xs:h-10 max-xs:[&_svg]:w-[1.2rem] max-xs:[&_svg]:h-[1.2rem]">
          <Check v-if="isCompleted('order_payment')" :size="28" />
          <Mail v-else :size="28" />
        </span>
      </li>
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:opacity-0 max-xs:p-0 max-xs:w-[10%] max-xs:after:p-0 max-xs:after:h-[0.8rem]"
        style="--step: '訂購成功'"
      >
        <div
          class="w-full h-[2px] bg-border-muted block"
          :class="isPast('order_payment') ? 'bg-brand' : ''"
        ></div>
      </li>
      <li
        class="flex w-1/5 flex-col items-center relative justify-center text-border-muted after:content-[var(--step)] after:block after:p-2 after:font-medium max-xs:p-0 max-xs:after:p-0 max-xs:after:pt-1 max-xs:after:text-[0.8rem]"
        :class="getStepClass('order_complete')"
        style="--step: '訂購成功'"
      >
        <span class="step-icon inline-flex items-center justify-center rounded-full w-[4.5rem] h-[4.5rem] border-2 border-border-muted m-0 shrink-0 text-base leading-[27px] max-xs:w-10 max-xs:h-10 max-xs:[&_svg]:w-[1.2rem] max-xs:[&_svg]:h-[1.2rem]"><Check :size="28" /></span>
      </li>
    </ul>
  </div>
</template>

<script>
import { ShoppingCart, List, Mail, Check } from 'lucide-vue-next';

const STEP_ORDER = ['check_cart', 'order_info', 'order_payment', 'order_complete'];

export default {
  name: 'CheckoutStepComponent',
  props: {
    step: String,
  },
  components: { ShoppingCart, List, Mail, Check },
  data() {
    return {};
  },
  computed: {
    currentIndex() {
      return STEP_ORDER.indexOf(this.step);
    },
  },
  methods: {
    isCompleted(stepName) {
      return STEP_ORDER.indexOf(stepName) < this.currentIndex;
    },
    isPast(stepName) {
      return STEP_ORDER.indexOf(stepName) <= this.currentIndex;
    },
    getStepClass(stepName) {
      const active = stepName === this.step;
      const completed = this.isCompleted(stepName);
      return {
        'text-brand [&_.step-icon]:text-white [&_.step-icon]:bg-brand [&_.step-icon]:border-brand': active || completed,
        '[&_.step-icon]:shadow-[0_0_0_rgba(136,102,77,0.4)] [&_.step-icon]:animate-pulse-ring': active,
      };
    },
  },
};
</script>
