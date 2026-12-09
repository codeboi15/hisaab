import type { NextConfig } from "next";

// Set STATIC_EXPORT=1 to produce a plain static site in /out (for static hosts).
// In static mode the /api/enquiry route is not available and the contact form
// falls back to the endpoint in NEXT_PUBLIC_ENQUIRY_ENDPOINT or to email.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The enquiry API lives in route.api.ts so it is left out of static exports.
  pageExtensions: isStatic ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  ...(isStatic ? { output: "export", images: { unoptimized: true }, trailingSlash: true } : {}),
};

export default nextConfig;
