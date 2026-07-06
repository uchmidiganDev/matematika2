// Telegram WebApp helper
export interface TgUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
}
declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        ready: () => void;
        expand: () => void;
        initData: string;
        initDataUnsafe?: { user?: TgUser };
        themeParams?: Record<string, string>;
        colorScheme?: "light" | "dark";
        disableVerticalSwipes?: () => void;
        enableClosingConfirmation?: () => void;
        BackButton?: { show: () => void; hide: () => void; onClick: (cb: () => void) => void };
        MainButton?: any;
        showAlert?: (msg: string) => void;
      };
    };
  }
}

export function getTg() {
  if (typeof window === "undefined") return undefined;
  return window.Telegram?.WebApp;
}

export function getTgUser(): TgUser | null {
  const tg = getTg();
  const u = tg?.initDataUnsafe?.user;
  if (u) return u;
  // dev fallback: localStorage
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("dev_tg_user");
    if (saved) return JSON.parse(saved);
  }
  return null;
}

export function getOrCreateDevUser(): TgUser {
  const u = getTgUser();
  if (u) return u;
  const id = Math.floor(Math.random() * 1_000_000_000);
  const dev: TgUser = { id, first_name: "Mehmon-" + id.toString().slice(-4) };
  if (typeof window !== "undefined") localStorage.setItem("dev_tg_user", JSON.stringify(dev));
  return dev;
}
