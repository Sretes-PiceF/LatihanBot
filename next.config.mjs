import withPWAInit from "next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.example.com", // <-- Tambahkan domain yang error ini
      },
      {
        protocol: "https",
        hostname: "*.ngrok-free.app", // Untuk gambar dari Backend Ngrok
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com", // Untuk fallback avatar
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org", // Jika ada data mock pakai wiki
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Untuk gambar dari Unsplash
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
