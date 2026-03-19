import type { Metadata, Viewport } from "next";
import "./globals.css";
import Disclaimer from "@/components/Disclaimer";
import Navigation from "@/components/Navigation";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";

export const metadata: Metadata = {
  title: "PetFirstAid - Emergency First Aid for Pets",
  description: "AI-powered emergency first-aid guide for pets. Step-by-step instructions for common pet emergencies.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased bg-background text-text-primary min-h-screen">
        <ServiceWorkerRegistration />
        <Disclaimer />
        <main className="pb-20 pt-14 min-h-screen">
          {children}
        </main>
        <Navigation />
      </body>
    </html>
  );
}
