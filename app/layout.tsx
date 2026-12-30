import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/sections/Closing";
import { profile, art } from "@/data/profile";
import { site, description } from "@/lib/site";
import "@/styles/globals.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900", variable: "--geist",
});
const mono = localFont({
  src: [
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2", weight: "700" },
  ], variable: "--jetbrains",
});
const title = profile.name + " — " + profile.role;
export const metadata: Metadata = {
  metadataBase: site,
  title: {default: title, template: "%s — Abhinav Dadwal"},
  description,
  openGraph: { title, description, type: "website", images: [new URL(art.heroStill, site)] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
