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

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="page-transition">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
