import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A+ Computers — Good tech. Great things.",
  description:
    "Meet your next favorite setup. Shop thoughtfully picked laptops, desktops, monitors, and audio at A+ Computers.",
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
