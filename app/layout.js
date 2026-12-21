import { Newsreader, Inter, IBM_Plex_Mono, Mogra } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import "./newsroom.css";

const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const display = Mogra({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  metadataBase: new URL("https://blog.aibxo.com"),
  title: {
    default: "aiBXO Blog",
    template: "aiBXO Â· %s",
  },
  description:
    "aiBXO is an applied AI research studio building calm, capable products â€” measured, open, and safe by design.",
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${display.variable}`}>
      <body id="top">
        <header className="news-header">
          <div className="container news-nav">
            <Link href="/" className="news-brand" aria-label="aiBXO Blog home">
              <Image src="/aibxo-mark.svg" alt="" width={32} height={32} />
              <span>aiBXO</span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/">Blog</Link>
              <a href="https://aibxo.com">aiBXO Lab ↗</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="news-footer">
          <div className="container news-nav">
            <Link href="/">aiBXO Blog</Link>
            <a href="https://aibxo.com">aiBXO Lab ↗</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
