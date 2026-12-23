import { watch, type Ref } from 'vue';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  );
}

export function useFocusTrap(containerRef: Ref<HTMLElement | null>, activeRef: Ref<boolean>) {
  let previouslyFocused: HTMLElement | null = null;

  function handleKeydown(e: KeyboardEvent) {
    if (e.key !== 'Tab' || !containerRef.value) return;
    const focusable = getFocusableElements(containerRef.value);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  watch(activeRef, (active) => {
    if (active) {
      previouslyFocused = document.activeElement as HTMLElement | null;
      document.addEventListener('keydown', handleKeydown);
      requestAnimationFrame(() => {
        const focusable = containerRef.value ? getFocusableElements(containerRef.value) : [];
        focusable[0]?.focus();
      });
    } else {
      document.removeEventListener('keydown', handleKeydown);
      previouslyFocused?.focus();
    }
  });
}
