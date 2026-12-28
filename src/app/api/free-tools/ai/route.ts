import { createHmac } from "node:crypto";
import { clientIpFrom } from "@/lib/visitorCountry";

// The AI template generator posts here. This forwards to the API with the
// site's shared secret and a hash of the visitor's IP and browser, so the API
// can limit each visitor without seeing either. The API checks every field.
//
// Needs SITE_VISITS_SECRET, with the same value here and on the API. Without
// it the tool says it isn't available.

const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|monitor|curl|wget|python|axios|node-fetch/i;
const MAX_BODY = 8_000;

const json = (status: number, body: unknown) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const refuse = (status: number, message: string) => json(status, { success: false, message });

export async function POST(request: Request) {
  const secret = process.env.SITE_VISITS_SECRET;
  const base = process.env.NEXT_PUBLIC_BASE_SERVER_URL?.replace(/\/+$/, "");
  const userAgent = request.headers.get("user-agent") ?? "";
  if (!secret || !base) return refuse(503, "The AI writer isn't available right now. Please try again later.");
  if (!userAgent || BOTS.test(userAgent)) return refuse(403, "Not allowed");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return refuse(413, "That's too much text. Please shorten it.");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return refuse(400, "Invalid request");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return refuse(400, "Invalid request");

  // The same all UTC day, so the API's hourly limit holds; it forgets its counts at midnight UTC.
  const day = new Date().toISOString().slice(0, 10);
  const visitor = createHmac("sha256", secret).update(`free-tools|${day}|${clientIpFrom(request.headers)}|${userAgent}`).digest("hex");
  try {
    const response = await fetch(`${base}/v1/free-tools/ai`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Site-Visits-Secret": secret },
      body: JSON.stringify({ ...body, visitor }),
      signal: AbortSignal.timeout(45_000),
    });
    const data: unknown = await response.json().catch(() => null);
    // A refused secret is our setup problem, not something the visitor can fix.
    if (response.status === 403) return refuse(503, "The AI writer isn't available right now. Please try again later.");
    return data ? json(response.status, data) : refuse(502, "The AI couldn't write messages just now. Please try again.");
  } catch {
    return refuse(504, "The AI took too long to answer. Please try again.");
  }
}
