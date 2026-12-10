
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "@/components/layout/site-header";
import Footer from "@/components/layout/footer";
import { ThemeProvider, themeInitScript } from "@/components/theme/theme-provider";
import { siteConfig } from "@/lib/site";

/* =========================================================
   LOCAL FONT CONFIGURATION
   Fonts are bundled with the project so the production
   build does not need to fetch Google Fonts.
   ========================================================= */

const displayFont = localFont({
  src: "../public/fonts/space-grotesk-latin.ttf",
  variable: "--font-display",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

const textFont = localFont({
  src: "../public/fonts/inter-latin.ttf",
  variable: "--font-text",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteConfig.url ? { metadataBase: new URL(siteConfig.url) } : {}),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: siteConfig.indexable, follow: siteConfig.indexable },
  openGraph: {
    type: "website",
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  icons: { icon: "/favicon.ico" },
};


export const viewport: Viewport = {
  themeColor: "#00030f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
  lang="en"
  data-theme="dark"
  // the inline script below sets data-theme before hydration, which
  // React otherwise flags as a server/client mismatch — this is expected
  suppressHydrationWarning
  className={`${displayFont.variable} ${textFont.variable} h-full antialiased`}
>
      <head>
        {/* Runs before paint so a returning dark-theme visitor never sees a
            flash of the light theme. Kept as a tiny inline script (not a
            module) so it blocks rendering instead of racing hydration. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
