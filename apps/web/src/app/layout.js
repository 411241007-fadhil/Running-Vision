// 📍 Lokasi di project: app/layout.js

import "./globals.css";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export const metadata = {
  title: {
    default: "Running Vision",
    template: "%s | Running Vision",
  },
  description: "Editorial running, gear, community, video, and music.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Optimasi preconnect untuk mengunduh Google Fonts secara paralel */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap"
        />
      </head>
      <body>
        <Navbar />
        {/* Kelas page-transition dihapus agar tidak bentrok dengan animasi masuk di tiap halaman */}
        <main id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}