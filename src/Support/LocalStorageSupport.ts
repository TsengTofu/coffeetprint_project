export default function LocalStorageSupport<T>(localStorageKey: string) {
  const saveItem = (value: T): void => {
    localStorage.setItem(localStorageKey, JSON.stringify(value));
  };
  const getItem = (): T | null => {
    try {
      return JSON.parse(localStorage.getItem(localStorageKey) ?? 'null');
    } catch {
      return null;
    }
  };
  const removeItem = (): void => localStorage.removeItem(localStorageKey);
  return { saveItem, getItem, removeItem };
}
