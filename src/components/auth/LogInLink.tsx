"use client";

import dynamic from "next/dynamic";
import { useState, type MouseEvent, type ReactNode } from "react";

const LogInModal = dynamic(() => import("./LogInModal"), { ssr: false });

/**
 * A "Log in" link that opens the sign-in modal on the current page instead of
 * leaving it. It stays a real link to /dashboard, so it still works before the
 * page's scripts run and when opened in a new tab. Clerk starts loading when
 * the pointer or focus reaches the link, so the modal is usually ready by the
 * time it is clicked.
 */
export function LogInLink({ children, className }: { children: ReactNode; className?: string }) {
  const [armed, setArmed] = useState(false);
  const [request, setRequest] = useState(0);
  const arm = () => setArmed(true);

  function open(event: MouseEvent<HTMLAnchorElement>) {
    // Ctrl/Cmd/Shift/middle click: let the browser open /dashboard as usual.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setArmed(true);
    setRequest((count) => count + 1);
  }

  return (
    <>
      <a
        href="/dashboard"
        className={className}
        onClick={open}
        onPointerEnter={arm}
        onTouchStart={arm}
        onFocus={arm}
      >
        {children}
      </a>
      {armed && <LogInModal request={request} />}
    </>
  );
}
