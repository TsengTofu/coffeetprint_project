<template>
  <section class="end">
    <WaveDivider color="#724632" />
    <div class="home-wrap">
      <SectionLabel num="04" zh="訂閱" en="Newsletter" />
      <div class="end__grid">
        <div data-aos="fade-up">
          <h2>下一個角落，<br />寄到你的信箱。</h2>
          <Form v-slot="{ errors }" ref="subscribe_form" @submit="getSubscribe">
            <div class="end__field">
              <Field
                id="home-subscribe-email"
                name="Email"
                type="email"
                aria-label="E-mail"
                placeholder="coffeet.print@gmail.com"
                rules="email|required"
                v-model="subscribe_email"
              />
              <button type="submit" aria-label="訂閱" :disabled="subscribe_email === '' || !!errors['Email']">
                <ArrowRight :size="18" />
              </button>
            </div>
            <ErrorMessage name="Email" class="end__error" />
          </Form>
        </div>
        <div class="end__photo" data-aos="fade-up" data-aos-delay="120">
          <img src="@/assets/images/subscribe_bg.jpg" alt="坐在窗邊喝咖啡的人" />
        </div>
      </div>
    </div>
    <p class="end__word" aria-hidden="true">CoffeetPrint</p>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { toast } from 'vue-sonner';
import { ArrowRight } from 'lucide-vue-next';
import LocalStorageSupport from '@/Support/LocalStorageSupport';
import SectionLabel from './SectionLabel.vue';
import WaveDivider from './WaveDivider.vue';

const subscribe_form = ref(null);
const subscribe_email = ref('');
const subscribe_email_list = ref(LocalStorageSupport('CoffeetPrintSubscribe').getItem() || []);

function getSubscribe() {
  if (subscribe_email_list.value.includes(subscribe_email.value)) {
    toast('已經加入訂閱，請輸入別的 E-mail');
  } else {
    subscribe_email_list.value.push(subscribe_email.value);
    LocalStorageSupport('CoffeetPrintSubscribe').saveItem(subscribe_email_list.value);
    toast('已成功加入訂閱！');
  }
  subscribe_email.value = '';
  subscribe_form.value?.resetForm();
}
</script>

<style scoped>
.end {
  position: relative;
  padding: clamp(3rem, 6vw, 5rem) 0 0;
  overflow-x: clip;
  background: var(--color-brand-deep);
  color: var(--color-paper);
}

.end__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: end;
  margin-top: clamp(2rem, 4vw, 3rem);
}

.end h2 {
  margin: 0 0 clamp(1.5rem, 3vw, 2.5rem);
  font: 900 clamp(2rem, 5vw, 4.4rem) / 1.25 var(--font-serif);
}

.end__field {
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 30rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid rgba(251, 249, 246, 0.6);
}

.end__field:focus-within {
  border-bottom-color: #fff;
}

.end__field :deep(input) {
  flex: 1;
  min-width: 0;
  height: 48px;
  border: 0;
  outline: 0;
  background: none;
  color: var(--color-paper);
  font: 400 1.05rem var(--font-sans);
}

.end__field :deep(input)::placeholder {
  color: rgba(251, 249, 246, 0.65);
}

.end__field button {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-paper);
  color: var(--color-brand-deep);
  cursor: pointer;
  transition: transform 0.3s, opacity 0.3s;
}

.end__field button:hover:not(:disabled) {
  transform: rotate(-45deg);
}

.end__field button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.end__field button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

.end__error {
  display: block;
  margin-top: 0.5rem;
  font-size: 14px;
}

.end__photo {
  justify-self: end;
  width: min(100%, 300px);
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 999px 999px 14px 14px;
}

.end__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.end__word {
  margin: clamp(2.5rem, 6vw, 5rem) 0 0;
  padding-bottom: clamp(1rem, 2.5vw, 2.5rem);
  font: 900 clamp(3rem, 15.2vw, 15rem) / 1 var(--font-kanit);
  letter-spacing: -0.03em;
  text-align: center;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(251, 249, 246, 0.45);
}

@media (max-width: 820px) {
  .end__grid {
    grid-template-columns: 1fr;
  }

  .end__photo {
    justify-self: start;
    width: 52vw;
  }
}
</style>
