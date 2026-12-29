import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hiqmal | Portfolio",
  description: "Portfolio of Hiqmal: code, photography, and film.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}