import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { COUNTRY_COOKIE, countryFrom } from "@/lib/visitorCountry";

// AutoTranslate can start immediately when the edge supplies a country.
function visitorCountryResponse(request: NextRequest) {
  const country = countryFrom(request.headers);
  if (!country || request.cookies.get(COUNTRY_COOKIE)?.value === country) return;
  const response = NextResponse.next();
  // No expiry: it lasts for the browser session, so travellers get re-checked.
  response.cookies.set(COUNTRY_COOKIE, country, {
    path: "/",
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
  });
  return response;
}

const withClerk = clerkMiddleware((_auth, request) => visitorCountryResponse(request));

// The homepage, /about, the blog, the free tools and shared menus have no session
// state. Serving them without a sign-in handshake keeps them fast and lets crawlers
// read them directly.
const publicPages = ["/", "/about", "/blog", "/tools", "/menu"];
function isPublicPage(pathname: string) {
  return publicPages.includes(pathname) || pathname.startsWith("/blog/") || pathname.startsWith("/tools/");
}

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  if (isPublicPage(request.nextUrl.pathname)) return visitorCountryResponse(request);
  return withClerk(request, event);
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|robots\\.txt$|sitemap\\.xml$|llms\\.txt$|llms-full\\.txt$|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
