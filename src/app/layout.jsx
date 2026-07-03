import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Movie Explorer",
  description: "Browse the latest popular movies",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-slate-950 text-white">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <h1 className="text-3xl font-bold tracking-wide text-red-500">
              🎬 Movie Explorer
            </h1>

            <nav className="hidden gap-8 text-gray-300 md:flex">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>

              <Link href="/" className="transition hover:text-white">
                Popular
              </Link>

              <Link href="/" className="transition hover:text-white">
                Top Rated
              </Link>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800 py-6 text-center text-sm text-gray-500">
          © 2026 Movie Explorer. All rights reserved.
        </footer>
      </body>
    </html>
  );
}