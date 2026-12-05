/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: build to plain HTML in out/, so no Node server (or its CVEs) runs in production.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
