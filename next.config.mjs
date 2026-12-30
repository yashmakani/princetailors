export default {
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              process.env.PUBLIC_LAUNCH === "true"
                ? "frame-ancestors 'none'"
                : "frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.site",
          },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
  experimental: { serverActions: { bodySizeLimit: "22mb" } },
  devIndicators: false,
};
