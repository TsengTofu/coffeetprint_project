<template>
  <div
    class="bg-bg-surface relative before:content-[''] before:bg-top before:bg-[url('@/assets/images/wave.svg')] before:bg-cover before:bg-no-repeat before:block before:w-full before:h-[150px] before:absolute before:top-[-100px] before:left-0 before:z-[1] max-xs:before:bg-[url('@/assets/images/wave_s.svg')] max-xs:before:h-[110px] max-xs:before:top-[-80px]"
  >
    <ul class="list-none space-y-24 py-16">

      <!-- 第一則：圖片偏左，文字卡右下角漂浮 -->
      <li class="relative w-full">
        <div
          class="w-full md:w-[60%] h-[340px] md:h-[480px] bg-[url('@/assets/images/about/about_food.jpg')] bg-cover bg-center"
        ></div>
        <div
          class="relative md:absolute md:right-0 md:bottom-[-32px]
                 w-full md:w-[46%]
                 bg-white shadow-xl p-8 md:p-10"
        >
          <p class="text-xs tracking-widest text-brand uppercase mb-3">Morning Ritual</p>
          <p class="font-bold text-2xl leading-snug mb-4">走！一起去咖啡廳吃早餐呀！</p>
          <p class="text-muted-foreground text-sm leading-relaxed mb-6">
            用咖啡廳早餐喚醒一天的活力，告訴自己「要準備工作囉」，也是一種儀式感。<br>
            如何？是不是聽起來不錯？要一起去吃早餐嗎？
          </p>
          <figcaption class="blockquote-footer mb-5">
            CoffeetPrint Author<cite title="Source Title">Tofu Tseng</cite>
          </figcaption>
          <Button
            variant="outline"
            class="border-brand text-brand hover:bg-brand hover:text-white gap-1"
            @click="getCoupon"
          >
            一起逛逛咖啡廳
            <ChevronRight :size="20" />
          </Button>
        </div>
      </li>

      <!-- 第二則：圖片偏右，文字卡左下角漂浮 -->
      <li class="relative w-full flex justify-end mt-16">
        <div
          class="w-full md:w-[60%] h-[340px] md:h-[480px] bg-[url('@/assets/images/about/about_food_2.jpg')] bg-cover bg-center"
        ></div>
        <div
          class="relative md:absolute md:left-0 md:bottom-[-32px]
                 w-full md:w-[46%]
                 bg-white shadow-xl p-8 md:p-10"
        >
          <p class="text-xs tracking-widest text-brand uppercase mb-3">Weekend Brunch</p>
          <p class="font-bold text-2xl leading-snug mb-4">還沒睡醒嗎？那來份早午餐吧！</p>
          <p class="text-muted-foreground text-sm leading-relaxed mb-6">
            假日睡到中午也沒關係，伸個懶腰，出門探索販售早午餐的咖啡廳也很不錯！<br>
            垂涎欲滴的班尼迪克蛋、酥脆的炸薯餅、鬆軟的吐司，搭配一杯紅茶。<br>
            啊！完美的週末早晨。
          </p>
          <figcaption class="blockquote-footer mb-5">
            CoffeetPrint Author<cite title="Source Title">Tofu Tseng</cite>
          </figcaption>
          <Button
            variant="outline"
            class="border-brand text-brand hover:bg-brand hover:text-white gap-1"
            @click="getCoupon"
          >
            約朋友一起吃早餐
            <ChevronRight :size="20" />
          </Button>
        </div>
      </li>

    </ul>
  </div>
</template>

<script>
import { toast } from 'vue-sonner';
import { ChevronRight } from 'lucide-vue-next';
import { Button } from '@/components/ui/Button';

export default {
  name: 'FeatureIntroComponent',
  components: { ChevronRight, Button },
  methods: {
    getCoupon() {
      toast('恭喜獲得折扣碼 - CodeWithCoffee');
    },
  },
};
</script>
