import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s1-ecp.packlane.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/mailer", destination: "/products/mailer", permanent: true },
      { source: "/product-box", destination: "/products/product-box", permanent: true },
      { source: "/product", destination: "/products/product-box", permanent: true },
      { source: "/shipping", destination: "/products/shipping", permanent: true },
      { source: "/econoflex", destination: "/products/econoflex", permanent: true },
      { source: "/products/product", destination: "/products/product-box", permanent: true },
      { source: "/inspiration/:slug/", destination: "/inspiration/:slug", permanent: true },
      { source: "/products/:slug/", destination: "/products/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
