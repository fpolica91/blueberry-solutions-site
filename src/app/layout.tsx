import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Blueberry Solutions LLC",
    template: "%s | Blueberry Solutions LLC",
  },
  description:
    "Blueberry Solutions LLC — Makers of Comfort Hands Gloves. Therapeutic gloves designed to relax your hands and relieve your stress.",
  metadataBase: new URL("https://blueberrysolutions.com"),
};

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Contact", href: "/contact" },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        {/* Header */}
        <header className="bg-primary">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/main-logo.png"
                alt="Blueberry Solutions"
                width={200}
                height={70}
                className="h-14 w-auto sm:h-16"
                priority
              />
            </Link>
            <nav className="hidden items-center gap-6 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium uppercase tracking-wide text-white hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href="https://www.amazon.com/dp/B0G7699CR7"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-secondary px-6 py-2.5 text-sm font-medium text-white hover:bg-secondary/90 sm:inline-flex"
            >
              Shop Now
            </a>
          </div>
        </header>

        <main className="min-h-[60vh]">{children}</main>

        {/* Footer */}
        <footer className="bg-primary text-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {/* Col 1: Logo + About */}
              <div>
                <Image
                  src="/images/footer-logo.png"
                  alt="Blueberry Solutions"
                  width={180}
                  height={60}
                  className="mb-4 h-16 w-auto"
                />
                <p className="text-sm leading-relaxed text-white/80">
                  Blueberry Solutions LLC — Makers of Comfort Hands Gloves.
                  Therapeutic gloves designed to relax your hands and relieve
                  your stress.
                </p>
              </div>

              {/* Col 2: Contact */}
              <div>
                <h3 className="mb-4 text-lg font-semibold">Contact</h3>
                <ul className="space-y-3 text-sm text-white/80">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 size-4 flex-shrink-0" />
                    23 Comfort Street, Cozy Town, CT 06510
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="size-4 flex-shrink-0" />
                    <a href="tel:15613360847" className="hover:underline">
                      1-561-336-0847
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="size-4 flex-shrink-0" />
                    <a
                      href="mailto:support@comforthands.care"
                      className="hover:underline"
                    >
                      support@comforthands.care
                    </a>
                  </li>
                </ul>
              </div>

              {/* Col 3: Links */}
              <div>
                <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
                <ul className="space-y-2 text-sm text-white/80">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      href="https://comforthands.care"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      ComfortHands.care
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-white/20 pt-6 text-center text-xs text-white/60">
              &copy; {new Date().getFullYear()} Blueberry Solutions LLC. All
              rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
