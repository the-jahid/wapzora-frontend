import { useEffect, type RefObject } from "react";

/**
 * Closes an open header menu when the visitor presses Escape, or clicks or tabs
 * outside the header. Escape also puts the focus back on the menu's button.
 * With `focusFirst`, the menu's first link gets the focus as it opens.
 */
export function useMenuDismiss(header: RefObject<HTMLElement | null>, open: boolean, close: () => void, focusFirst: boolean) {
  useEffect(() => {
    if (!open) return;
    const trigger = header.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
    if (focusFirst) header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus();
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        trigger?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [header, open, close, focusFirst]);
}
