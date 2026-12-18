import type { NextConfig } from "next";

// Site images come from the public Supabase Storage bucket (see img() in src/lib/content.ts).
// Stored items carry full Supabase URLs, so the host is allowed even when the env var is missing.
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/site-images/**" }],
  },
  // The personal-site pages were folded into the NutraMed structure (Dec 2026); keep old links working.
  redirects() {
    const moved: [string, string][] = [
      ["/clinic-institute", "/about#facilities"],
      ["/upcoming-plans", "/about#facilities"],
      ["/journey", "/about/founder#milestones"],
      ["/services", "/departments"],
      ["/student-work", "/academy#training"],
      ["/gallery", "/news#gallery"],
    ];
    return moved.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/:lang(en|ur)${from}`, destination: `/:lang${to}`, permanent: true },
    ]);
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
