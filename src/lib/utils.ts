import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 文章標題在後台可能夾帶圖示用的 HTML（例如 <span class="material-icons-round">schedule</span>），
// 顯示成純文字前先把圖示整段拿掉，再移除其餘標籤。
export function plainTitle(html?: string | null): string {
  return String(html || '')
    .replace(/<(span|i)[^>]*class=["'][^"']*material-icons[^"']*["'][^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]+>/g, '')
    .trim();
}
