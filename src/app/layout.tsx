import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'leaflet/dist/leaflet.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rosslyn Commuter",
  description: "Commute and carpool information for Rosslyn workers from Mabopane, Soshanguve, and Ga-Rankuwa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="border-b bg-white sticky top-0 z-50">
          <div className="max-w-md mx-auto flex justify-around py-2">
            <a href="/commute" className="text-sm font-medium">Commute</a>
            <a href="/carpool" className="text-sm font-medium">Carpool</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
