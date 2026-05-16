import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next Card",
  description: "A calm card-based action companion with plan, deck, and proof modes."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
