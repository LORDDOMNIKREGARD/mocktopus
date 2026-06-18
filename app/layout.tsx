import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mocktopus — IPMAT Interview Mentorship",
  description:
    "Mock interviews that feel uncomfortably real, built by IIM students who sat in the same chair you'll sit in.",
  openGraph: {
    title: "Mocktopus — IPMAT Interview Mentorship",
    description:
      "From current IPMers to future ones. Sharp, honest prep for the day it actually matters.",
    url: "https://mocktopus.prep",
    siteName: "Mocktopus",
    locale: "en_IN",
    type: "website",
  },
};

// ─────────────────────────────────────────────
// Navbar
// ─────────────────────────────────────────────

const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Plans", href: "#plans" },
  { label: "8 Dimensions", href: "#dimensions" },
  { label: "Resources", href: "#resources" },
  { label: "Business Hub", href: "#business-hub" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

function Navbar(): React.ReactElement {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-800/60 bg-[#0d0b10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Mocktopus logo"
            width={36}
            height={36}
            className="rounded-full"
            priority
          />
          <span className="font-playfair text-lg font-semibold tracking-tight text-white">
            Mocktopus
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-400 transition-colors duration-200 hover:bg-white/5 hover:text-white"
            >
              {label}
            </Link>
          ))}
          <Link
            href="https://instagram.com/mocktopus.prep"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-md px-3 py-1.5 text-sm font-medium text-neutral-400 transition-colors duration-200 hover:bg-white/5 hover:text-white"
            aria-label="Mocktopus Instagram"
          >
            @mocktopus.prep
          </Link>
        </nav>

        {/* CTA cluster */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-lg border border-neutral-700 bg-transparent px-4 py-2 text-sm font-medium text-neutral-300 transition-all duration-200 hover:border-neutral-500 hover:text-white sm:inline-flex"
          >
            Student Login
          </Link>
          <Link
            href="#plans"
            className="inline-flex items-center gap-1.5 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-rose-900/40 transition-all duration-200 hover:bg-rose-600"
          >
            Book your mock
          </Link>
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#0d0b10] font-sans text-neutral-100 antialiased">
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-neutral-800 bg-[#0d0b10] py-10 text-center text-sm text-neutral-500">
          <p>
            © {new Date().getFullYear()} Mocktopus · IPMAT Interview Mentorship
            · 2026 Batch
          </p>
        </footer>
      </body>
    </html>
  );
}
