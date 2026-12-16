"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether this browser looks signed in, without loading Clerk. Clerk keeps a
 * readable `__client_uat` cookie (suffixed `__client_uat_<id>` in newer
 * versions) holding the time of the last sign-in, or 0 once signed out; its
 * own middleware reads the same cookie. Good enough to pick which buttons a
 * public page shows: if the session has quietly expired, /dashboard asks the
 * visitor to log in again.
 */
function readHint(): boolean {
  return document.cookie.split(";").some((pair) => {
    const [name, value] = pair.trim().split("=");
    return name.startsWith("__client_uat") && Number(value) > 0;
  });
}

const subscribe = () => () => {};

/** False on the server and on first paint, then the cookie's answer. */
export function useSignedInHint(): boolean {
  return useSyncExternalStore(subscribe, readHint, () => false);
}
