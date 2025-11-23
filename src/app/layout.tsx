import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lefa - Travel to Earn",
  description: "Gamified tourism experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} antialiased bg-cream text-ink`}>
        <div className="min-h-screen bg-cream flex justify-center">
          <div className="w-full max-w-md md:max-w-none bg-white min-h-screen shadow-2xl relative flex flex-col">
            <Providers>{children}</Providers>
          </div>
        </div>
      </body>
    </html>
  );
}
