import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = "Mohamed Elbeek — Full-Stack Developer";
const description =
  "I build full-stack web apps end to end — clean, responsive interfaces on the front, secure and tested APIs behind them — and ship them to production.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Mohamed Elbeek" },
  description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
