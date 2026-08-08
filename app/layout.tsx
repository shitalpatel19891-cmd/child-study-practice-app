import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ServiceWorkerRegistration } from "@/shared/components/ServiceWorkerRegistration";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Child Study Practice",
    template: "%s | Child Study Practice",
  },
  description:
    "A child-friendly study app that turns lesson images into easy English and Gujarati practice.",
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: "#f4efe4",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/capture", label: "Capture" },
  { href: "/practice", label: "Practice" },
  { href: "/progress", label: "Progress" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <header className="site-header">
            <Link href="/" className="brand" aria-label="Child Study Practice home">
              <span className="brand-mark">CS</span>
              <span className="brand-copy">
                <strong>Child Study</strong>
                <span>Practice every day</span>
              </span>
            </Link>
            <nav className="site-nav" aria-label="Primary">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="app-main">{children}</main>
        </div>
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
