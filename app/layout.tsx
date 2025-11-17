import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Symbiotic Prompt Engineer Mastery Program - Coming Soon",
  description: "Tired of shallow AI tips and templates that don't actually build anything real? This program walks you step-by-step from blank slate to a production-ready AI project.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

