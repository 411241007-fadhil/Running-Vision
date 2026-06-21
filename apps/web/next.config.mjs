/** @type {import('next').NextConfig} */

import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDirectory, "../..");

loadEnv({
path: path.join(projectRoot, ".env"),
});

const apiProxyTarget =
process.env.API_PROXY_TARGET ?? "http://127.0.0.1:4000";

const nextConfig = {
poweredByHeader: false,
reactStrictMode: true,
compress: true,
devIndicators: false,

allowedDevOrigins: [
"rejoice-tidiness-bounding.ngrok-free.dev",
"*.ngrok-free.dev",
"*.ngrok-free.app",
],

images: {
formats: ["image/avif", "image/webp"],
deviceSizes: [640, 768, 1024, 1280, 1536],
imageSizes: [16, 32, 48, 64, 96, 128, 256],
},

async rewrites() {
return [
{
source: "/api/v1/:path*",
destination: `${apiProxyTarget}/api/v1/:path*`,
},
];
},
};

export default nextConfig;
