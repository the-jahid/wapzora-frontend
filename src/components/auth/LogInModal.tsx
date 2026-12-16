"use client";

import { ClerkProvider, useAuth, useClerk } from "@clerk/nextjs";
import { useEffect } from "react";

import { clerkAppearance } from "@/components/theme/clerkAppearance";

const appearance = clerkAppearance("light");

/**
 * Opens Clerk's sign-in modal over the current page each time `request` goes
 * up. Mounted on demand by LogInLink, so pages without a session (the landing
 * page, the blog) only download Clerk once someone means to log in.
 */
function Opener({ request }: { request: number }) {
  const clerk = useClerk();
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!request || !isLoaded) return;
    if (isSignedIn) {
      window.location.assign("/dashboard");
      return;
    }
    clerk.openSignIn({
      appearance,
      forceRedirectUrl: "/dashboard",
      signUpForceRedirectUrl: "/dashboard/chat",
    });
  }, [request, isLoaded, isSignedIn, clerk]);

  return null;
}

export default function LogInModal({ request }: { request: number }) {
  return (
    <ClerkProvider signInFallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard/chat">
      <Opener request={request} />
    </ClerkProvider>
  );
}
