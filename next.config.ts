import type { NextConfig } from "next";

// The voice workspace was removed on 2026-12-14. Saved links to it open the chat
// agents instead. Temporary (307), so browsers don't hold on to it for good.
const removedDashboardPages = ["voice", "agents", "calls", "demo-call", "outbound"];

const nextConfig: NextConfig = {
  // The dev-only "N" badge sat on top of the sidebar's footer controls and
  // the phone tab bar in every corner. Off; compile and runtime errors still
  // show their overlay. Production never renders it either way.
  devIndicators: false,
  async redirects() {
    return [
      ...removedDashboardPages.map((page) => ({
        source: `/dashboard/${page}/:path*`,
        destination: "/dashboard/chat",
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
