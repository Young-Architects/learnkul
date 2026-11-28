import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { site } from "@/config/site";
// Display: a chunky, slightly quirky grotesque that echoes the logo's rounded gold lettering.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Mono is reserved for real code and terminal output.
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
export const metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: `${site.name} — Live coding classes for DevOps, AI, Java & Full Stack`,
        template: `%s · ${site.name}`,
    },
    description: site.description,
    openGraph: {
        title: `${site.name} — ${site.tagline}`,
        description: site.description,
        type: "website",
        siteName: site.name,
    },
    twitter: { card: "summary_large_image", title: site.name, description: site.description },
};
export const viewport = {
    themeColor: "#0D0C0B",
    width: "device-width",
    initialScale: 1,
};
export default function RootLayout({ children }) {
    return (<html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      {/* suppressHydrationWarning: browser extensions (e.g. Colorzilla's cz-shortcut-listen) inject attributes on <body> */}
      <body className="font-sans" suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-ink-950">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>);
}
