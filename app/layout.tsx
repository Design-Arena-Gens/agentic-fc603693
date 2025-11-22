import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EEXI Upgrade Blueprint",
  description:
    "Board-ready presentation on accelerating energy efficiency for existing vessels under the IMO EEXI framework."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
