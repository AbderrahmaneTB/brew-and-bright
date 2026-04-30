import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew & Bright Coffee",
  description: "Start your day strong with the perfect coffee.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col bg-cream font-satoshi text-brown">
        {children}
      </body>
    </html>
  );
}
