import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/core/Header";

export const metadata: Metadata = {
  title: "threeninty",
  description: "A stock market terminal for the Indian market.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}