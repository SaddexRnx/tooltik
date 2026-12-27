import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Geist, Geist_Mono, Readex_Pro } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers";
import { en } from "@/lib/i18n/en";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin", "latin-ext"],
});

// Russian: Familjen Grotesk has no Cyrillic, so those letters come from Geist.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["cyrillic"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false, // developer details only
});

// Picked up by the html[dir="rtl"] rule in globals.css.
const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-readex",
  preload: false,
});

export const metadata: Metadata = {
  title: en["meta.title"],
  description: en["meta.description"],
};

export const viewport: Viewport = {
  themeColor: "#0e4a46",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`dark ${familjen.variable} ${geistSans.variable} ${geistMono.variable} ${readex.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
