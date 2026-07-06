import { useEffect } from "react";
import { getTg } from "@/lib/telegram";

// Screenshot deterrent (web da to'liq bloklash imkoni yo'q, ammo:
// - context menu va selection blokirovka
// - sahifa fokusdan chiqsa overlay
// - Telegram WebApp closing confirmation
export function useScreenshotGuard() {
  useEffect(() => {
    const tg = getTg();
    try {
      tg?.ready();
      tg?.expand();
      tg?.disableVerticalSwipes?.();
      tg?.enableClosingConfirmation?.();
    } catch {}

    const preventContext = (e: Event) => e.preventDefault();
    const preventCopy = (e: Event) => e.preventDefault();
    document.addEventListener("contextmenu", preventContext);
    document.addEventListener("copy", preventCopy);
    document.addEventListener("cut", preventCopy);
    document.addEventListener("dragstart", preventContext);

    // Print blokirovka
    const beforePrint = (e: Event) => {
      e.preventDefault();
      document.body.style.visibility = "hidden";
    };
    const afterPrint = () => {
      document.body.style.visibility = "visible";
    };
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);

    return () => {
      document.removeEventListener("contextmenu", preventContext);
      document.removeEventListener("copy", preventCopy);
      document.removeEventListener("cut", preventCopy);
      document.removeEventListener("dragstart", preventContext);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);
}
