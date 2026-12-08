import type { NextConfig } from "next";

// Dashboard admin website dipindah ke dashboard chatbot (satu tempat kelola reservasi).
const CHATBOT_DASHBOARD_URL = (process.env.CHATBOT_DASHBOARD_URL ?? "https://chatbot.haruna.coffee").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "standalone",
  // Izinkan akses dev resources (/_next/*, HMR) dari HP/perangkat lain di LAN
  allowedDevOrigins: ["192.168.1.10"],
  async redirects() {
    return [
      { source: "/dashboard", destination: CHATBOT_DASHBOARD_URL, permanent: false },
      { source: "/dashboard/:path*", destination: CHATBOT_DASHBOARD_URL, permanent: false },
      // Reservasi sepenuhnya di chatbot: buka WhatsApp ke nomor bot (nomornya ditentukan chatbot).
      { source: "/reservasi/:path*", destination: `${CHATBOT_DASHBOARD_URL}/api/v1/public/reservasi`, permanent: false },
      { source: "/api/reservasi/:path*", destination: "/reservasi", permanent: false },
    ];
  },
};

export default nextConfig;
