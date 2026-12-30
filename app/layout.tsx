import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const generalSans = localFont({
  src: [
    { path: './fonts/GeneralSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/GeneralSans-Bold.woff2',    weight: '700', style: 'normal' },
    { path: './fonts/GeneralSans-Medium.woff2',  weight: '800', style: 'normal' },
  ],
  variable: '--font-general-sans',
});

// These come from Google Fonts but live in ./fonts, so dev and build never
// depend on Google's servers (their URLs can break next/font/google).
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-space-grotesk",
});

// Storybook hero: tall condensed headline, handwritten notes, typewriter labels.
const display = localFont({
  src: "./fonts/SofiaSansExtraCondensed-Variable.woff2",
  weight: "600 700",
  display: "swap",
  variable: "--font-display-src",
});
const script = localFont({
  src: "./fonts/Caveat-Variable.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-script-src",
});
const typewriter = localFont({
  src: [
    { path: "./fonts/CourierPrime-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/CourierPrime-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-type-src",
});

export const metadata: Metadata = {
  title: "Abel Adane | Portfolio",
  description: "Personal portfolio of Abel Adane — Full Stack Web Developer & Junior UI/UX Designer",
  // "a." favicon, matching the "abel adane." wordmark
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${spaceGrotesk.className} ${generalSans.variable} ${display.variable} ${script.variable} ${typewriter.variable} bg-page text-ink`}>
        {children}
      </body>
    </html>
  );
}
