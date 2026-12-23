<template>
  <div class="bg-surface-flat">
    <!-- 滿版 Hero -->
    <div
      class="bg-[url('@/assets/images/about_us_bg.jpg')] bg-cover bg-center w-full min-h-[500px] flex items-center max-xs:min-h-[400px] max-xs:items-end"
    >
      <div class="container flex justify-end">
        <div class="w-full md:w-[380px] max-w-full py-8">
          <div
            class="p-8 rounded-2xl bg-white/92 text-justify backdrop-blur-sm max-xs:rounded-b-none"
          >
            <h3>
              <Navigation :size="20" />
              找到屬於自己的咖啡廳
            </h3>
            <h4>
              不論是工作討論、放鬆閒聊<br>
              擁有自己的小角落是重要的
            </h4>
            <p>
              每個人都有屬於自己放鬆的方式<br>
              有些人是自己靜靜的待著就行<br>
              有些人則是需要透過與生活互動<br><br>
              你是哪一種呢？<br><br>
            </p>
            <Button
              variant="outline"
              class="border-brand text-brand hover:bg-brand hover:text-white gap-1"
              @click="$router.push('/products')"
            >
              探索自己的小角落
              <ChevronRight :size="20" />
            </Button>
          </div>
        </div>
      </div>
    </div>
    <FeatureIntroComponent />
    <div class="container">
      <FAQListComponent />
      <ContactFormComponent class="mt-8" />
    </div>
  </div>
  <SubscribeComponent />
</template>

<script>
import { Navigation, ChevronRight } from 'lucide-vue-next';
import FeatureIntroComponent from '../../components/Front/About/Feature/FeatureIntro.vue';
import FAQListComponent from '../../components/Front/About/FAQ/FAQList.vue';
import SubscribeComponent from '../../components/Front/About/Subscribe/Subscribe.vue';
import ContactFormComponent from '../../components/Front/About/ContactForm.vue';
import { Button } from '@/components/ui/Button';

export default {
  name: 'About',
  components: {
    Navigation,
    ChevronRight,
    FeatureIntroComponent,
    FAQListComponent,
    SubscribeComponent,
    ContactFormComponent,
    Button,
  },
};
</script>
