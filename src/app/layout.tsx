import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import { LocationProvider } from "@/src/components/LocationProvider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siaga ID",
  description: "Direktori layanan publik",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F8F7] pb-24 md:pb-0">
        <LocationProvider>
          <Navbar />
          {children}
        </LocationProvider>

        <Script id="gt-settings">
          {`window.gtranslateSettings = {
            default_language: "id",
            languages: ["id", "en"],
            wrapper_selector: ".gtranslate_wrapper"
          }`}
        </Script>
        <Script src="https://cdn.gtranslate.net/widgets/latest/flags.js" />
      </body>
    </html>
  );
}