import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { site } from "@/content/site";
import "./globals.css";

/* Anek Latin, drawn by Ek Type in Mumbai. Variable in both weight and width. */
const anek = localFont({
  src: "../fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});
const splineMono = localFont({
  src: "../fonts/spline-sans-mono.woff2",
  variable: "--font-spline-mono",
  weight: "300 700",
  preload: false,
});

const description =
  "Mitansh Kanani: founder, software engineer, AI/ML engineer. Building GOCO (a programming language, compiler and IDE), AI-assisted platforms, and full-stack systems.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description,
  authors: [{ name: site.name }],
  openGraph: { title: site.name, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#12154c" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anek.variable} ${splineMono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
