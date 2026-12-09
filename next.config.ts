import type { NextConfig } from "next";

// Set STATIC_EXPORT=1 to produce a plain static site in /out (for static hosts).
// Use `npm run build:static`, which sets it and leaves out the /api/enquiry route;
// the contact form then falls back to NEXT_PUBLIC_ENQUIRY_ENDPOINT or to email.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStatic ? { output: "export", images: { unoptimized: true }, trailingSlash: true } : {}),
};

export default nextConfig;
